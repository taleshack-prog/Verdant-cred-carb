import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DevicesService, RegisterDeviceDto } from './devices.service';
import { TelemetryService } from './telemetry.service';
import { CollectorService } from './collector.service';

@ApiTags('Devices')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('devices')
export class DevicesController {
  constructor(
    private readonly devicesService: DevicesService,
    private readonly telemetryService: TelemetryService,
    private readonly collectorService: CollectorService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Registra novo dispositivo com descoberta de protocolo' })
  async register(@Body() dto: RegisterDeviceDto, @Req() req: any) {
    return this.devicesService.register(req.user.id, dto);
  }

  @Get('my')
  @ApiOperation({ summary: 'Lista dispositivos do produtor autenticado' })
  async myDevices(@Req() req: any) {
    return this.devicesService.findByUser(req.user.id);
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Retorna telemetria em tempo real para o dashboard' })
  async dashboard(@Req() req: any) {
    const devices = await this.devicesService.findByUser(req.user.id);

    if (devices.length === 0) {
      return { devices: [], summary: { totalPowerKw: 0, totalEnergyKwh: 0, totalCo2Kg: 0, devicesOnline: 0 } };
    }

    const dashboardData = await this.telemetryService.getDashboardData(req.user.id, devices);

    const summary = {
      totalPowerKw: dashboardData.reduce((s, d) => s + d.powerKw, 0),
      totalEnergyKwh: dashboardData.reduce((s, d) => s + d.energyKwh, 0),
      totalCo2Kg: dashboardData.reduce((s, d) => s + d.co2SavedKg, 0),
      devicesOnline: dashboardData.filter(d => d.status === 'ONLINE' || d.status === 'OK').length,
    };

    return { devices: dashboardData, summary };
  }

  @Post('collect')
  @ApiOperation({ summary: 'Dispara coleta manual de telemetria para todos os dispositivos' })
  async collect(@Req() req: any) {
    const devices = await this.devicesService.findByUser(req.user.id);
    const results = await Promise.allSettled(
      devices.map(d => this.collectorService.collectFromDevice(d)),
    );
    const success = results.filter(r => r.status === 'fulfilled' && r.value).length;
    return { collected: success, total: devices.length };
  }

  @Get('all')
  @ApiOperation({ summary: 'Admin — lista todos os dispositivos da rede' })
  async allDevices() {
    return this.devicesService.findAll();
  }
}
