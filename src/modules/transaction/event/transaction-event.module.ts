import { Module } from '@nestjs/common';
import { TransactionServiceModule } from '../service/transaction.service.module';
import { TransactionEventController } from './transaction-event.controller';

@Module({ imports: [TransactionServiceModule], controllers: [TransactionEventController] })
export class TransactionEventModule {}
