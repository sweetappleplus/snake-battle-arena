import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, ValidateNested } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { AccountDto } from './account.dto';
import { Type } from 'class-transformer';
import { IBattleGame, IBattleGameBase } from '../../interfaces/models/battleGame.interface';
import { BattleDto } from './battle.dto';

export class BattleGameBaseDto implements IBattleGameBase {
  @ApiProperty({ required: false, type: () => BattleDto })
  @IsNotEmpty()
  @Type(() => BattleDto)
  @ValidateNested()
  battle: string | BattleDto;

  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  account: string | AccountDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  score: number;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  winner: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  finish: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  start: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  leave: boolean;

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  rejection?: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  received_score: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  duration: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  rating: number;

  @IsOptional()
  @ApiProperty({ required: false })
  start_time: Date;
}

export class BattleGameDto extends IntersectionType(BaseDto, BattleGameBaseDto) implements IBattleGame {}
