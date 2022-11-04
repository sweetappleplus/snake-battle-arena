import { IBattleGameCreate } from '../service/battleGame.service.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class BattleGameCreateDto implements Omit<IBattleGameCreate, 'start_time'> {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  battle: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  account: string;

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
}
