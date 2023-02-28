import { Module } from '@nestjs/common';
import { TransactionServiceModule } from './service/transaction.service.module';
import { TransactionRpcModule } from './rpc/transaction-rpc.module';
import { TransactionEventModule } from './event/transaction-event.module';
import { TransactionSiteModule } from './web/transaction-site.module';

@Module({
  imports: [TransactionServiceModule, TransactionRpcModule, TransactionEventModule, TransactionSiteModule],
})
export class TransactionModule {}
