import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, ValidateNested } from 'class-validator';
import { ApiProperty, IntersectionType, OmitType, PickType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { AccountDto, AccountShortDto } from './account.dto';
import { Exclude, Type } from 'class-transformer';
import {
  IBattleGame,
  IBattleGameBase,
  IBattleGameInfoBattle,
  IBattleGameOwnerBattle,
  IBattleGameSite,
} from '../../interfaces/models/battleGame.interface';
import { BattleDto } from './battle.dto';
import { IBattle } from '../../interfaces/models/battle.interface';
import { IAccountShort } from '../../interfaces/models/account.interface';

export class BattleGameBaseDto implements IBattleGameBase {
  @ApiProperty({ required: false, type: () => BattleDto })
  @IsNotEmpty()
  @Type(() => BattleDto)
  @ValidateNested()
  battle: string & IBattle;

  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  account: string & AccountDto;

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

export class BattleGameSiteDto
  extends OmitType(BattleGameDto, ['account', 'battle'] as const)
  implements IBattleGameSite {
  @Exclude()
  account: string;

  @Exclude()
  battle: string;
}

export class BattleGameOwnerBattleSiteDto
  extends PickType(BattleGameDto, ['id', 'score', 'winner', 'finish', 'start', 'leave', 'rating'] as const)
  implements IBattleGameOwnerBattle {
  @ApiProperty({ required: false, type: () => AccountShortDto })
  @IsNotEmpty()
  @Type(() => AccountShortDto)
  @ValidateNested()
  account: IAccountShort;
}

export class BattleGameInfoBattleSiteDto
  extends OmitType(BattleGameDto, ['account', 'battle'] as const)
  implements IBattleGameInfoBattle {
  @ApiProperty({ required: false, type: () => AccountShortDto })
  @IsNotEmpty()
  @Type(() => AccountShortDto)
  @ValidateNested()
  account: IAccountShort;
}
