import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { UserEntity } from '@modules/auth/entities/user.entity';
import { DeviceEntity } from '@modules/devices/entities/device.entity';
import { TelemetryEntity } from '@modules/devices/entities/telemetry.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, DeviceEntity, TelemetryEntity])],
  controllers: [AdminController],
})
export class AdminModule {}
