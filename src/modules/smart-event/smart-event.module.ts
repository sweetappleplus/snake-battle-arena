import { Module } from '@nestjs/common';
import { SmartEventRpcModule } from './rpc/smart-event-rpc.module';

@Module({
  imports: [SmartEventRpcModule],
})
export class SmartEventModule {}
