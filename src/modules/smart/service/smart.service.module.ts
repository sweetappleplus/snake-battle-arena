import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Smart } from './smart.entity';
import { RabbitModule } from '../../../lib/modules/rabbit/rabbit.module';
import { SMART_CLIENT } from '../smart.constants';
import { SmartService } from './smart.service';

@Module({
  imports: [TypeOrmModule.forFeature([Smart]), RabbitModule(SMART_CLIENT)],
  providers: [{ provide: 'ISmartService', useClass: SmartService }],
  exports: [{ provide: 'ISmartService', useClass: SmartService }],
})
export class SmartServiceModule {}
