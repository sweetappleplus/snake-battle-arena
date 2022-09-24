import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { ITransaction, ITransactionBase } from '../../interfaces/models/transaction.interface';
import { Currency } from '../../enums/common.enums';
import { TransactionType } from '../../enums/transaction.enums';
import { AccountFieldDto } from '../account-field.dto';

export class TransactionBaseDto extends AccountFieldDto implements ITransactionBase {
  @IsString()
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
}

export class TransactionDto extends IntersectionType(BaseDto, TransactionBaseDto) implements ITransaction {}
