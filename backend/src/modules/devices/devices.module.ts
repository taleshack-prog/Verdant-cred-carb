import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { DeviceEntity } from './entities/device.entity';
import { TelemetryEntity } from './entities/telemetry.entity';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { TelemetryService } from './telemetry.service';
import { CollectorService } from './collector.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([DeviceEntity, TelemetryEntity]),
    HttpModule,
  ],
  controllers: [DevicesController],
  providers: [DevicesService, TelemetryService, CollectorService],
  exports: [DevicesService, TelemetryService, CollectorService],
})
export class DevicesModule {}
