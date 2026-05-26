import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { SchedulerService } from './scheduler.service';
import { DevicesModule } from '@modules/devices/devices.module';

@Module({
  imports: [ScheduleModule.forRoot(), DevicesModule],
  providers: [SchedulerService],
})
export class SchedulerModule {}
