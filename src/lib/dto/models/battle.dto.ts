import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { Currency } from '../../enums/common.enums';
import { IBattle, IBattleBase } from '../../interfaces/models/battle.interface';
import { AccountDto } from './account.dto';
import { Type } from 'class-transformer';

export class BattleBaseDto implements IBattleBase {
  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  creator: AccountDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  amount: number;

  @ApiProperty({ enum: Currency, enumName: 'Currency' })
  @IsNotEmpty()
  @IsEnum(Currency)
  currency: Currency;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  open: boolean;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  party: number;

  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  winner: AccountDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  players: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false })
  password?: string;
}

export class BattleDto extends IntersectionType(BaseDto, BattleBaseDto) implements IBattle {}
