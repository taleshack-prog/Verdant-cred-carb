import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TelemetryEntity } from './entities/telemetry.entity';

export interface TelemetryData {
  deviceId: string;
  powerKw: number;
  energyKwh: number;
  efficiency: number;
  temperatureC?: number;
  ch4FlowM3h?: number;
  ch4Pct?: number;
  status: string;
  confidenceScore: number;
  rawData?: Record<string, unknown>;
  rawDataHash?: string;
  timestamp?: Date;
}

export interface DashboardData {
  deviceId: string;
  brand: string;
  model: string;
  category: string;
  location: string;
  status: string;
  powerKw: number;
  energyKwh: number;
  efficiency: number;
  temperatureC: number;
  co2SavedKg: number;
  confidenceScore: number;
  lastSeen: Date;
  history: { hour: string; powerKw: number }[];
}

const EMISSION_FACTOR = 0.0000817;
const CH4_GWP = 28;

@Injectable()
export class TelemetryService {
  private readonly logger = new Logger(TelemetryService.name);

  constructor(
    @InjectRepository(TelemetryEntity)
    private readonly repo: Repository<TelemetryEntity>,
  ) {}

  async save(data: TelemetryData): Promise<TelemetryEntity> {
    const record = this.repo.create({
      deviceId: data.deviceId,
      powerKw: data.powerKw,
      energyKwh: data.energyKwh,
      efficiency: data.efficiency,
      temperatureC: data.temperatureC,
      ch4FlowM3h: data.ch4FlowM3h,
      ch4Pct: data.ch4Pct,
      status: data.status,
      confidenceScore: data.confidenceScore,
      rawData: data.rawData,
      rawDataHash: data.rawDataHash,
      timestamp: data.timestamp ?? new Date(),
    });
    return this.repo.save(record);
  }

  async getLatest(deviceId: string): Promise<TelemetryEntity | null> {
    return this.repo.findOne({
      where: { deviceId },
      order: { timestamp: 'DESC' },
    });
  }

  async getHistory(deviceId: string, hours = 7): Promise<TelemetryEntity[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.repo
      .createQueryBuilder('t')
      .where('t.device_id = :deviceId', { deviceId })
      .andWhere('t.timestamp >= :since', { since })
      .orderBy('t.timestamp', 'ASC')
      .limit(hours * 4)
      .getMany();
  }

  calculateCO2(energyKwh: number, category: string, ch4FlowM3h?: number, ch4Pct?: number): number {
    if (category === 'BIOGAS' && ch4FlowM3h && ch4Pct) {
      return ch4FlowM3h * (ch4Pct / 100) * CH4_GWP * EMISSION_FACTOR * 1000;
    }
    return energyKwh * EMISSION_FACTOR * 1000;
  }

  async getDashboardData(userId: string, devices: any[]): Promise<DashboardData[]> {
    const results: DashboardData[] = [];

    for (const device of devices) {
      const latest = await this.getLatest(device.deviceId);
      const history = await this.getHistory(device.deviceId, 7);

      const powerKw = latest ? Number(latest.powerKw) : 0;
      const energyKwh = latest ? Number(latest.energyKwh) : 0;
      const efficiency = latest ? Number(latest.efficiency) : 0;
      const temperatureC = latest ? Number(latest.temperatureC) : 0;
      const co2SavedKg = this.calculateCO2(energyKwh, device.category, latest?.ch4FlowM3h, latest?.ch4Pct);

      const historyFormatted = history.map(h => ({
        hour: new Date(h.timestamp).getHours() + 'h',
        powerKw: Number(h.powerKw),
      }));

      results.push({
        deviceId: device.deviceId,
        brand: device.brand,
        model: device.model,
        category: device.category,
        location: device.location || '',
        status: latest?.status || device.status,
        powerKw,
        energyKwh,
        efficiency,
        temperatureC,
        co2SavedKg,
        confidenceScore: latest ? Number(latest.confidenceScore) : Number(device.confidenceScore),
        lastSeen: device.lastSeen || new Date(),
        history: historyFormatted,
      });
    }

    return results;
  }
}
