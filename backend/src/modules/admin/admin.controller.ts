import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '@modules/auth/entities/user.entity';
import { DeviceEntity } from '@modules/devices/entities/device.entity';
import { TelemetryEntity } from '@modules/devices/entities/telemetry.entity';

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('admin')
export class AdminController {
  constructor(
    @InjectRepository(UserEntity) private readonly users: Repository<UserEntity>,
    @InjectRepository(DeviceEntity) private readonly devicesRepo: Repository<DeviceEntity>,
    @InjectRepository(TelemetryEntity) private readonly telemetryRepo: Repository<TelemetryEntity>,
  ) {}

  @Get('producers')
  async producers() {
    const users = await this.users.find({ order: { createdAt: 'DESC' } });
    return users.map(u => ({
      id: u.id,
      name: u.fullName,
      email: u.email,
      role: u.role,
      isActive: u.isActive,
      kycVerified: u.kycVerified,
      createdAt: u.createdAt,
    }));
  }

  @Get('devices')
  async devices() {
    return this.devicesRepo.find({ order: { createdAt: 'DESC' } });
  }

  @Get('summary')
  async summary() {
    const totalUsers    = await this.users.count();
    const totalDevices  = await this.devicesRepo.count();
    const onlineDevices = await this.devicesRepo.count({ where: { status: 'ONLINE' } });
    const totalTelemetry = await this.telemetryRepo.count();

    const latestTelemetry = await this.telemetryRepo.find({
      order: { timestamp: 'DESC' },
      take: 100,
    });

    const totalPowerKw = latestTelemetry.reduce((s, t) => s + Number(t.powerKw), 0);
    const totalEnergyKwh = latestTelemetry.reduce((s, t) => s + Number(t.energyKwh), 0);
    const totalCo2Kg = totalEnergyKwh * 0.0000817 * 1000;

    return {
      totalUsers,
      totalDevices,
      onlineDevices,
      totalTelemetry,
      totalPowerKw: +totalPowerKw.toFixed(2),
      totalEnergyKwh: +totalEnergyKwh.toFixed(2),
      totalCo2Kg: +totalCo2Kg.toFixed(2),
      totalVCC: +(totalCo2Kg / 1000).toFixed(4),
    };
  }

  @Patch('producers/:id/kyc')
  async approveKyc(@Param('id') id: string, @Body() body: { verified: boolean }) {
    await this.users.update(id, { kycVerified: body.verified });
    return { success: true };
  }

  @Patch('producers/:id/status')
  async updateStatus(@Param('id') id: string, @Body() body: { isActive: boolean }) {
    await this.users.update(id, { isActive: body.isActive });
    return { success: true };
  }
}
