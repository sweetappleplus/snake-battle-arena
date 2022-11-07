import { Module } from '@nestjs/common';
import { TransactionServiceModule } from '../service/transaction.service.module';
import { TransactionSiteController } from './transaction-site.controller';

@Module({
  imports: [TransactionServiceModule],
  controllers: [TransactionSiteController],
})
export class TransactionSiteModule {}
