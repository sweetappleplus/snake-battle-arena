import { IdFieldQueryDto } from 'lib/dto/id-field.query.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { BaseServiceOptionsDto } from 'lib/dto/base.service.options.dto';
import { ISmartEventQuery } from '../service/smart.service.interface';
import { SmartEventType } from '../../../lib/enums/models/smart-event.enums';

export class SmartEventQueryDto extends IdFieldQueryDto implements ISmartEventQuery {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  externalId?: string;

  @ApiProperty({ enum: SmartEventType, enumName: 'SmartEventType', required: false })
  @IsOptional()
  @IsEnum(SmartEventType)
  event?: SmartEventType;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  transactionHash?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  recipient?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  amountRecipient?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  amountCommision?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  currency?: string;
}

export class SmartEventRPCQueryDto {
  @ValidateNested()
  @Type(() => SmartEventQueryDto)
  query: SmartEventQueryDto;

  @IsOptional()
  @Type(() => BaseServiceOptionsDto)
  @ValidateNested()
  options?: BaseServiceOptionsDto;
}
