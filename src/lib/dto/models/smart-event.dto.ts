import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { ISmartEvent, ISmartEventBase } from '../../interfaces/models/smart-event.interface';
import { SmartEventType } from '../../enums/models/smart-event.enums';
import { Type } from 'class-transformer';

export class SmartEventBaseDto implements ISmartEventBase {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  externalId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  transactionHash: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  blockNumber: number;

  @ApiProperty({ enum: SmartEventType, enumName: 'SmartEventType' })
  @IsNotEmpty()
  @IsEnum(SmartEventType)
  event: SmartEventType;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  recipient?: string;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @ApiProperty({ required: false })
  amountRecipient?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @ApiProperty({ required: false })
  amountCommision?: number;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  currency?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false })
  sender?: string;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @ApiProperty({ required: false })
  amount?: number;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ required: false })
  isExpired?: boolean;
}

export class SmartEventDto extends IntersectionType(BaseDto, SmartEventBaseDto) implements ISmartEvent {}
