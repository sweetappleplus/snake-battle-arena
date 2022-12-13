import { Module } from '@nestjs/common';
import { SmartServiceModule } from './service/smart.service.module';
import { SmartRpcModule } from './rpc/smart-rpc.module';

@Module({
  imports: [SmartServiceModule, SmartRpcModule],
})
export class SmartModule {}
