import { Module } from '@nestjs/common';
import { NonceServiceModule } from '../service/nonce.service.module';
import { NonceRPCController } from './nonce-rpc.controller';

@Module({
  imports: [NonceServiceModule],
  controllers: [NonceRPCController],
})
export class NonceRPCModule {}
