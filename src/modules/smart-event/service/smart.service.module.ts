import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';
import { SMART_EVENT_CLIENT } from '../smart-event.constants';
import { SmartEvent } from './smart-event.entity';
import { SmartEventService } from './smart.service';

@Module({
  imports: [TypeOrmModule.forFeature([SmartEvent]), RabbitModule(SMART_EVENT_CLIENT)],
  providers: [{ provide: 'ISmartEventService', useClass: SmartEventService }],
  exports: [{ provide: 'ISmartEventService', useClass: SmartEventService }],
})
export class SmartEventServiceModule {}
