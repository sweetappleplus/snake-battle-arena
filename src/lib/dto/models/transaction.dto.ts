import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { ITransaction, ITransactionBase } from '../../interfaces/models/transaction.interface';
import { Currency } from '../../enums/common.enums';
import { TransactionStatusType, TransactionType } from '../../enums/transaction.enums';
import { AccountDto } from './account.dto';
import { Type } from 'class-transformer';

export class TransactionBaseDto implements ITransactionBase {
  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  account: string | AccountDto;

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

export class TransactionDto extends IntersectionType(BaseDto, TransactionBaseDto) implements ITransaction {}
