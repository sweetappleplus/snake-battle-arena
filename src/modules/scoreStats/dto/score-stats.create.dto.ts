import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ScoreStatsCreateDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  battle: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  battleGame: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  account: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  score: number;
}
