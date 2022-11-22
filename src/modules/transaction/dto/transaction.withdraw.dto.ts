import { ITransactionWithdraw } from '../service/transaction.service.interface';
import { ApiProperty, PickType } from '@nestjs/swagger';
import { TransactionDto } from '../../../lib/dto/models/transaction.dto';
import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class TransactionWithdrawDto
  extends PickType(TransactionDto, ['currency'] as const)
  implements ITransactionWithdraw {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  @Min(1)
  amount: number;
}
