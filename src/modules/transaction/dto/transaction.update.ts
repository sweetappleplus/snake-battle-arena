import { ApiProperty } from '@nestjs/swagger';
import { TransactionStatusType } from '../../../lib/enums/transaction.enums';
import { IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ITransactionUpdate } from '../service/transaction.service.interface';
import { TransactionQueryDto } from './transaction.query';

export class TransactionUpdateDto implements ITransactionUpdate {
  @ApiProperty({ enum: TransactionStatusType, enumName: 'TransactionStatusType', required: false })
  @IsOptional()
  @IsEnum(TransactionStatusType)
  status?: TransactionStatusType;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  operation?: string;
}

export class TransactionRPCUpdateDto {
  @ValidateNested()
  @Type(() => TransactionQueryDto)
  query: TransactionQueryDto;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => TransactionUpdateDto)
  update: TransactionUpdateDto;
}
