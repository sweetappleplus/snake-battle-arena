import { IsBoolean, IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { IAccount, IAccountBase, IAccountShort } from 'lib/interfaces/models/account.interface';
import { LangFieldDto } from '../lang-field.dto';
import { WalletAddressFieldDto } from '../wallet-address-field.dto';
import { BlockedFieldDto } from '../blocked-field.dto';
import { BaseDto } from '../base.dto';
import { NicknameFieldDto } from '../nickname-field.dto';
import { Exclude, Expose } from 'class-transformer';

export class AccountBaseDto
  extends IntersectionType(
    IntersectionType(NicknameFieldDto, BlockedFieldDto),
    IntersectionType(LangFieldDto, WalletAddressFieldDto),
  )
  implements IAccountBase {
  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  active: boolean;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  inGame: boolean;

  @IsString()
  @ApiProperty({ required: false })
  avatarId?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  rating: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  snk: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  esnk: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  bnb: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  ebnb: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  busd: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  ebusd: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  tickets: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  wins: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  loses: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  draws: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  games: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  listGame: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  firstGame: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  withdrawBlocked: boolean;
}

export class AccountDto extends IntersectionType(BaseDto, AccountBaseDto) implements IAccount {}

@Exclude()
export class AccountShortDto implements IAccountShort {
  @Expose()
  @IsNotEmpty()
  @ApiProperty()
  @IsUUID()
  id: string;

  @Expose()
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  nickname: string;
}
