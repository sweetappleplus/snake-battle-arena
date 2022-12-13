import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';
import { Transaction } from './transaction.entity';
import { TRANSACTION_CLIENT } from '../transaction.constants';
import { TransactionService } from './transaction.service';

@Module({
  imports: [TypeOrmModule.forFeature([Transaction]), RabbitModule(TRANSACTION_CLIENT)],
  providers: [{ provide: 'ITransactionService', useClass: TransactionService }],
  exports: [{ provide: 'ITransactionService', useClass: TransactionService }],
})
export class TransactionServiceModule {}
