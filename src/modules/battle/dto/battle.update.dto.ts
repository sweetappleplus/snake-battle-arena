import { BattleRPCQueryDto } from './battle.query.dto';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { IBattleUpdate } from '../service/battle.service.interface';
import { ApiProperty } from '@nestjs/swagger';

export class BattleSiteUpdateDto implements IBattleUpdate {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  open: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  party: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  winner: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  players: number;
}

export class BattleUpdateRPCDto extends BattleRPCQueryDto {
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => BattleSiteUpdateDto)
  update: BattleSiteUpdateDto;
}
