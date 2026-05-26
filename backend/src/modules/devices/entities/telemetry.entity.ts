import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, ManyToOne, JoinColumn, Index,
} from 'typeorm';
import { DeviceEntity } from './device.entity';

@Entity('telemetry_logs')
@Index(['deviceId', 'timestamp'])
export class TelemetryEntity {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column({ name: 'device_id', length: 100 }) deviceId: string;

  @Column({ name: 'power_kw', type: 'decimal', precision: 12, scale: 4, default: 0 })
  powerKw: number;

  @Column({ name: 'energy_kwh', type: 'decimal', precision: 18, scale: 6, default: 0 })
  energyKwh: number;

  @Column({ name: 'efficiency', type: 'decimal', precision: 5, scale: 4, default: 0 })
  efficiency: number;

  @Column({ name: 'temperature_c', type: 'decimal', precision: 7, scale: 2, nullable: true })
  temperatureC: number;

  @Column({ name: 'ch4_flow_m3h', type: 'decimal', precision: 10, scale: 4, nullable: true })
  ch4FlowM3h: number;

  @Column({ name: 'ch4_pct', type: 'decimal', precision: 5, scale: 2, nullable: true })
  ch4Pct: number;

  @Column({ name: 'status', length: 20, default: 'OK' }) status: string;

  @Column({ name: 'confidence_score', type: 'decimal', precision: 5, scale: 4, default: 0 })
  confidenceScore: number;

  @Column({ name: 'raw_data', type: 'jsonb', nullable: true }) rawData: Record<string, unknown>;

  @Column({ name: 'raw_data_hash', length: 66, nullable: true }) rawDataHash: string;

  @Column({ name: 'timestamp' }) timestamp: Date;

  @ManyToOne(() => DeviceEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'device_id', referencedColumnName: 'deviceId' })
  device: DeviceEntity;

  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
