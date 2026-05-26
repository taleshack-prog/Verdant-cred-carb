import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import { ConfigService } from '@nestjs/config';
import { DeviceEntity, DeviceCategory } from './entities/device.entity';

import { IsString, IsNotEmpty, IsOptional, IsEnum, IsNumber, IsObject } from 'class-validator';

export class RegisterDeviceDto {
  @IsString() @IsNotEmpty() deviceId: string;
  @IsString() @IsNotEmpty() brand: string;
  @IsString() @IsNotEmpty() model: string;
  @IsEnum(['SOLAR','BIOGAS','WIND','GENERIC']) category: DeviceCategory;
  @IsString() @IsNotEmpty() protocol: string;
  @IsOptional() @IsString() apiEndpoint?: string;
  @IsString() authType: string;
  @IsOptional() @IsObject() credentials?: Record<string, unknown>;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsNumber() latitude?: number;
  @IsOptional() @IsNumber() longitude?: number;
  @IsOptional() @IsNumber() confidenceScore?: number;
}

@Injectable()
export class DevicesService {
  private readonly logger = new Logger(DevicesService.name);
  private readonly key: Buffer;
  private readonly IV = 16;

  constructor(
    @InjectRepository(DeviceEntity)
    private readonly repo: Repository<DeviceEntity>,
    private readonly config: ConfigService,
  ) {
    const hex = config.get<string>('ENCRYPTION_KEY', '0'.repeat(64));
    this.key = Buffer.from(hex, 'hex');
  }

  private encrypt(text: string): string {
    const iv = crypto.randomBytes(this.IV);
    const cipher = crypto.createCipheriv('aes-256-cbc', this.key, iv);
    let enc = cipher.update(text, 'utf8', 'hex');
    enc += cipher.final('hex');
    return iv.toString('hex') + ':' + enc;
  }

  private decrypt(value: string): string {
    const [ivHex, encHex] = value.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv('aes-256-cbc', this.key, iv);
    const dec = Buffer.concat([
      decipher.update(Buffer.from(encHex, 'hex')),
      decipher.final(),
    ]);
    return dec.toString('utf8');
  }

  async register(userId: string, dto: RegisterDeviceDto): Promise<DeviceEntity> {
    const existing = await this.repo.findOne({ where: { deviceId: dto.deviceId } });
    if (existing) {
      this.logger.warn('Dispositivo ja registrado: ' + dto.deviceId);
      return existing;
    }

    const encCredentials = dto.credentials
      ? this.encrypt(JSON.stringify(dto.credentials))
      : null;

    const device = this.repo.create({
      ...dto,
      userId,
      encryptedCredentials: encCredentials,
      status: 'OFFLINE',
      confidenceScore: dto.confidenceScore ?? 0,
    });

    await this.repo.save(device);
    this.logger.log('Dispositivo registrado: ' + dto.deviceId + ' para usuario ' + userId);
    return device;
  }

  async findByUser(userId: string): Promise<DeviceEntity[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }

  async findAll(): Promise<DeviceEntity[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findByDeviceId(deviceId: string): Promise<DeviceEntity | null> {
    return this.repo.findOne({ where: { deviceId } });
  }

  async getCredentials(deviceId: string): Promise<Record<string, unknown> | null> {
    const device = await this.repo.findOne({ where: { deviceId } });
    if (!device?.encryptedCredentials) return null;
    try {
      return JSON.parse(this.decrypt(device.encryptedCredentials));
    } catch {
      return null;
    }
  }

  async updateStatus(deviceId: string, status: 'ONLINE' | 'OFFLINE' | 'ERROR', confidence?: number): Promise<void> {
    await this.repo.update(
      { deviceId },
      { status, lastSeen: new Date(), ...(confidence !== undefined && { confidenceScore: confidence }) },
    );
  }
}
