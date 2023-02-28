import { ITransactionCreate } from '../service/transaction.service.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Currency } from '../../../lib/enums/common.enums';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';

export class TransactionCreateDto implements ITransactionCreate {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  account: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  operation?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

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

  @ApiProperty({ enum: TransactionStatusType, enumName: 'TransactionStatusType', required: false })
  @IsOptional()
  @IsEnum(TransactionStatusType)
  status?: TransactionStatusType;
}
