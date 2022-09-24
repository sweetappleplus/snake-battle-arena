import { Module } from '@nestjs/common';
import { TransactionServiceModule } from './service/transaction.service.module';
import { TransactionRpcModule } from './rpc/transaction-rpc.module';

@Module({
  imports: [TransactionServiceModule, TransactionRpcModule],
})
export class TransactionModule {}
