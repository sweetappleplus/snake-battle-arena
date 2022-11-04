import { ITransactionWithdraw } from '../service/transaction.service.interface';
import { PickType } from '@nestjs/swagger';
import { TransactionDto } from '../../../lib/dto/models/transaction.dto';

export class TransactionWithdrawDto
  extends PickType(TransactionDto, ['amount', 'currency'] as const)
  implements ITransactionWithdraw {}
