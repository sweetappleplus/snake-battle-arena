import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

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

  @ApiProperty({})
  @IsNotEmpty()
  @Transform(({ value }) => new Date(value))
  @IsDate()
  start_time: Date;
}
