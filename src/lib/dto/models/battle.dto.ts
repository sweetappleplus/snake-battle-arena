import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { ApiProperty, IntersectionType, OmitType, PickType } from '@nestjs/swagger';
import { BaseDto } from '../base.dto';
import { Currency } from '../../enums/common.enums';
import {
  IBattle,
  IBattleBase,
  IBattleInfoSite,
  IBattleOwnerSite,
  IBattleSite,
} from '../../interfaces/models/battle.interface';
import { AccountDto, AccountShortDto } from './account.dto';
import { Type } from 'class-transformer';
import { IAccount, IAccountShort } from '../../interfaces/models/account.interface';
import { BattleGameInfoBattleSiteDto, BattleGameOwnerBattleSiteDto } from './battleGame.dto';

export class BattleBaseDto implements IBattleBase {
  @ApiProperty({ required: false, type: () => AccountDto })
  @IsNotEmpty()
  @Type(() => AccountDto)
  @ValidateNested()
  creator: IAccount & IAccountShort & string;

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
  winner: IAccount & IAccountShort & string;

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

export class BattleSiteDto
  extends PickType(BattleDto, ['id', 'amount', 'currency', 'players', 'createDate'] as const)
  implements IBattleSite {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  rating: number;

  @ApiProperty({ type: AccountShortDto })
  @Type(() => AccountShortDto)
  @ValidateNested()
  creator: AccountShortDto;
}

export class BattleOwnerSiteDto
  extends PickType(BattleDto, ['id', 'amount', 'currency', 'open', 'createDate'] as const)
  implements IBattleOwnerSite {
  @ApiProperty({ type: [BattleGameOwnerBattleSiteDto] })
  @IsNotEmpty()
  @Type(() => BattleGameOwnerBattleSiteDto)
  @ValidateNested({ each: true })
  battleGames: BattleGameOwnerBattleSiteDto[];
}

export class BattleInfoSiteDto
  extends OmitType(BattleDto, ['creator', 'winner', 'password'] as const)
  implements IBattleInfoSite {
  @ApiProperty({ type: AccountShortDto })
  @Type(() => AccountShortDto)
  @ValidateNested()
  creator: AccountShortDto;

  @ApiProperty({ type: AccountShortDto })
  @Type(() => AccountShortDto)
  @ValidateNested()
  winner: AccountShortDto;

  @ApiProperty({ type: [BattleGameInfoBattleSiteDto] })
  @IsNotEmpty()
  @Type(() => BattleGameInfoBattleSiteDto)
  @ValidateNested({ each: true })
  battleGames: BattleGameInfoBattleSiteDto[];
}
