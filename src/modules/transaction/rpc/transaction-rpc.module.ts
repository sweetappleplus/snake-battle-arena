import { Module } from '@nestjs/common';
import { TransactionServiceModule } from '../service/transaction.service.module';
import { TransactionRpcController } from './transaction-rpc.controller';

@Module({
  imports: [TransactionServiceModule],
  controllers: [TransactionRpcController],
})
export class TransactionRpcModule {}
