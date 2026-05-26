import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { DevicesService } from '@modules/devices/devices.service';
import { CollectorService } from '@modules/devices/collector.service';

@Injectable()
export class SchedulerService implements OnModuleInit {
  private readonly logger = new Logger(SchedulerService.name);
  private isRunning = false;

  constructor(
    private readonly devicesService: DevicesService,
    private readonly collectorService: CollectorService,
  ) {}

  onModuleInit() {
    this.logger.log('Scheduler inicializado — coleta a cada 15 minutos');
    // Primeira coleta ao iniciar (sem await para nao bloquear o startup)
    this.collectAll().catch(err => this.logger.error('Coleta inicial falhou: ' + err.message));
  }

  @Cron(CronExpression.EVERY_5_MINUTES)
  async collectAll() {
    if (this.isRunning) {
      this.logger.warn('Coleta anterior ainda em andamento — pulando ciclo');
      return;
    }

    this.isRunning = true;
    const start = Date.now();

    try {
      const devices = await this.devicesService.findAll();

      if (devices.length === 0) {
        this.logger.log('Nenhum dispositivo cadastrado — aguardando');
        return;
      }

      this.logger.log('Iniciando coleta para ' + devices.length + ' dispositivo(s)');

      const results = await Promise.allSettled(
        devices.map(d => this.collectorService.collectFromDevice(d)),
      );

      const success = results.filter(r => r.status === 'fulfilled' && r.value).length;
      const failed  = results.filter(r => r.status === 'rejected' || !((r as any).value)).length;
      const elapsed = ((Date.now() - start) / 1000).toFixed(1);

      this.logger.log(
        'Coleta concluida: ' + success + '/' + devices.length +
        ' sucesso | ' + failed + ' falhas | ' + elapsed + 's'
      );

    } catch (error: any) {
      this.logger.error('Erro no scheduler: ' + error.message);
    } finally {
      this.isRunning = false;
    }
  }
}
