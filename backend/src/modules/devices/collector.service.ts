import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import * as crypto from 'crypto';
import { DeviceEntity } from './entities/device.entity';
import { TelemetryService, TelemetryData } from './telemetry.service';
import { DevicesService } from './devices.service';

@Injectable()
export class CollectorService {
  private readonly logger = new Logger(CollectorService.name);
  private readonly adapterUrl: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
    private readonly telemetryService: TelemetryService,
    private readonly devicesService: DevicesService,
  ) {
    this.adapterUrl = config.get('PYTHON_ADAPTER_URL', 'http://localhost:8000');
  }

  async collectFromDevice(device: DeviceEntity): Promise<TelemetryData | null> {
    try {
      const credentials = await this.devicesService.getCredentials(device.deviceId);
      let rawData: Record<string, unknown> = {};

      if (device.apiEndpoint && credentials) {
        rawData = await this.fetchFromApi(device, credentials);
      } else {
        rawData = this.generateSimulatedData(device);
        this.logger.warn('Usando dados simulados para ' + device.deviceId + ' (sem endpoint configurado)');
      }

      const normalized = await this.normalizeWithClaude(rawData, device.deviceId, device.brand);

      const telemetry: TelemetryData = {
        deviceId: device.deviceId,
        powerKw: normalized.power_kw ?? 0,
        energyKwh: normalized.energy_kwh ?? 0,
        efficiency: normalized.efficiency ?? 0,
        temperatureC: normalized.temperature_c,
        status: normalized.status ?? 'OK',
        confidenceScore: normalized.confidence ?? 0,
        rawData,
        rawDataHash: '0x' + crypto.createHash('sha256').update(JSON.stringify(rawData)).digest('hex'),
        timestamp: new Date(),
      };

      if (device.category === 'BIOGAS' && rawData.flow_m3h) {
        telemetry.ch4FlowM3h = Number(rawData.flow_m3h);
        telemetry.ch4Pct = Number(rawData.ch4_pct ?? 68);
      }

      await this.telemetryService.save(telemetry);
      await this.devicesService.updateStatus(device.deviceId, 'ONLINE', normalized.confidence);

      this.logger.log('Telemetria coletada: ' + device.deviceId + ' | ' + telemetry.powerKw + 'kW');
      return telemetry;

    } catch (error: any) {
      this.logger.error('Falha na coleta de ' + device.deviceId + ': ' + error.message);
      await this.devicesService.updateStatus(device.deviceId, 'ERROR');
      return null;
    }
  }

  private async fetchFromApi(device: DeviceEntity, credentials: Record<string, unknown>): Promise<Record<string, unknown>> {
    const headers: Record<string, string> = {};

    if (device.authType === 'api_key' && credentials.api_key) {
      headers['X-API-Key'] = String(credentials.api_key);
    } else if (device.authType === 'bearer' && credentials.api_key) {
      headers['Authorization'] = 'Bearer ' + credentials.api_key;
    } else if (device.authType === 'basic' && credentials.username) {
      const auth = Buffer.from(credentials.username + ':' + credentials.password).toString('base64');
      headers['Authorization'] = 'Basic ' + auth;
    }

    const url = device.apiEndpoint!.replace('{serial}', device.model);
    const response = await firstValueFrom(
      this.http.get(url, { headers, timeout: 10000 }),
    );
    return response.data;
  }

  private generateSimulatedData(device: DeviceEntity): Record<string, unknown> {
    const hour = new Date().getHours();
    const solarFactor = hour >= 6 && hour <= 18
      ? Math.sin(((hour - 6) / 12) * Math.PI) * 0.9 + 0.1
      : 0.05;

    if (device.category === 'SOLAR') {
      const basePower = 5000 + Math.random() * 8000;
      return {
        gen_pow: Math.round(basePower * solarFactor),
        tot_en: Math.round(120000 + Math.random() * 80000),
        temp: Math.round(35 + Math.random() * 15),
        timestamp: Math.floor(Date.now() / 1000),
        serial: device.model,
      };
    }

    if (device.category === 'BIOGAS') {
      return {
        flow_m3h: +(38 + Math.random() * 10).toFixed(1),
        ch4_pct: Math.round(65 + Math.random() * 8),
        pressure_bar: +(1.1 + Math.random() * 0.3).toFixed(2),
        temp_c: Math.round(36 + Math.random() * 5),
        timestamp: Math.floor(Date.now() / 1000),
      };
    }

    return { power: Math.round(1000 + Math.random() * 3000), timestamp: Math.floor(Date.now() / 1000) };
  }

  private async normalizeWithClaude(rawData: Record<string, unknown>, deviceId: string, brand: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.http.post(
          this.adapterUrl + '/normalize',
          { data: rawData, device_id: deviceId, device_type: brand.toUpperCase() },
          { timeout: 15000 },
        ),
      );
      return (response.data as any).normalized ?? response.data;
    } catch (error: any) {
      this.logger.error('Falha na normalizacao Claude: ' + error.message);
      return { power_kw: 0, energy_kwh: 0, efficiency: 0, status: 'ERROR', confidence: 0 };
    }
  }
}
