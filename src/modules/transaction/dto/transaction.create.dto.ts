import { ITransactionCreate } from '../service/transaction.service.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Currency } from '../../../lib/enums/common.enums';
import { TransactionType } from '../../../lib/enums/transaction.enums';

export class TransactionCreateDto implements ITransactionCreate {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  account: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  operation?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  amount: bigint;

  @IsNumber()
  @ApiProperty({ required: false })
  commission?: number;

  @ApiProperty({ enum: Currency, enumName: 'Currency' })
  @IsNotEmpty()
  @IsEnum(Currency)
  currency: Currency;

  @ApiProperty({ enum: TransactionType, enumName: 'TransactionType' })
  @IsNotEmpty()
  @IsEnum(TransactionType)
  type: TransactionType;
}
