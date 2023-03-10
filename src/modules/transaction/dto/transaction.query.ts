import { ApiProperty } from '@nestjs/swagger';
import { TransactionStatusType, TransactionType } from '../../../lib/enums/transaction.enums';
import { IsEnum, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { BaseServiceOptionsDto } from '../../../lib/dto/base.service.options.dto';
import { IdFieldQueryDto } from '../../../lib/dto/id-field.query.dto';
import { ITransactionEntityQuery } from '../service/transaction.service.interface';

export class TransactionQueryDto extends IdFieldQueryDto implements ITransactionEntityQuery {
  @ApiProperty({ enum: TransactionType, enumName: 'TransactionType', required: false })
  @IsOptional()
  @IsEnum(TransactionType)
  type?: TransactionType;

  @ApiProperty({ enum: TransactionStatusType, enumName: 'TransactionStatusType', required: false })
  @IsOptional()
  @IsEnum(TransactionStatusType)
  status?: TransactionStatusType;
}

export class TransactionRPCQueryDto {
  @ValidateNested()
  @Type(() => TransactionQueryDto)
  query: TransactionQueryDto;

  @IsOptional()
  @Type(() => BaseServiceOptionsDto)
  @ValidateNested()
  options?: BaseServiceOptionsDto;
}
