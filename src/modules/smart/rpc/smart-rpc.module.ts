import { Module } from '@nestjs/common';
import { SmartServiceModule } from '../service/smart.service.module';
import { SmartRpcController } from './smart-rpc.controller';

@Module({
  imports: [SmartServiceModule],
  controllers: [SmartRpcController],
})
export class SmartRpcModule {}
