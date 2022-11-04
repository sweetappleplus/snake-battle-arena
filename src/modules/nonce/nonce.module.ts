import { Module } from '@nestjs/common';
import { NonceRPCModule } from './rpc/nonce-rpc.module';

@Module({
  imports: [NonceRPCModule],
})
export class NonceModule {}
