import { Module } from '@nestjs/common';
import { SmartEventRpcController } from './smart-event-rpc.controller';
import { SmartEventServiceModule } from '../service/smart.service.module';

@Module({
  imports: [SmartEventServiceModule],
  controllers: [SmartEventRpcController],
})
export class SmartEventRpcModule {}
