import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn,
} from 'typeorm';
import { UserEntity } from '@modules/auth/entities/user.entity';

export type DeviceStatus = 'ONLINE' | 'OFFLINE' | 'ERROR';
export type DeviceCategory = 'SOLAR' | 'BIOGAS' | 'WIND' | 'GENERIC';

@Entity('devices')
export class DeviceEntity {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column({ name: 'device_id', length: 100, unique: true })
  deviceId: string;

  @Column({ length: 50 }) brand: string;
  @Column({ length: 100 }) model: string;

  @Column({ type: 'enum', enum: ['SOLAR','BIOGAS','WIND','GENERIC'], default: 'SOLAR' })
  category: DeviceCategory;

  @Column({ length: 100 }) protocol: string;
  @Column({ name: 'api_endpoint', length: 500, nullable: true }) apiEndpoint: string;

  @Column({ name: 'encrypted_credentials', type: 'text', nullable: true })
  encryptedCredentials: string | null;

  @Column({ name: 'auth_type', length: 20, default: 'api_key' })
  authType: string;

  @Column({ length: 255, nullable: true }) location: string;

  @Column({ name: 'latitude', type: 'decimal', precision: 10, scale: 6, nullable: true })
  latitude: number;

  @Column({ name: 'longitude', type: 'decimal', precision: 10, scale: 6, nullable: true })
  longitude: number;

  @Column({ name: 'status', type: 'varchar', length: 20, default: 'OFFLINE' })
  status: DeviceStatus;

  @Column({ name: 'confidence_score', type: 'decimal', precision: 5, scale: 4, default: 0 })
  confidenceScore: number;

  @Column({ name: 'last_seen', nullable: true }) lastSeen: Date;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ name: 'user_id' }) userId: string;

  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
