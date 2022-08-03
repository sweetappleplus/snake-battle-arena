import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { IAccount, IAccountBase } from 'lib/interfaces/models/account.interface';
import { LangFieldDto } from '../lang-field.dto';
import { WalletAddressFieldDto } from '../wallet-address-field.dto';
import { BlockedFieldDto } from '../blocked-field.dto';
import { IsMobilePhone } from '../../utils/validate.utils';
import { BaseDto } from '../base.dto';

export class AccountBaseDto
  extends IntersectionType(
    IntersectionType(FullNameFiledDto, BlockedFieldDto),
    IntersectionType(LangFieldDto, WalletAddressFieldDto),
  )
  implements IAccountBase {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  email: string;

  @ApiProperty({ description: 'Mobile phone number' })
  @IsNotEmpty()
  @IsMobilePhone()
  phone: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty()
  active: boolean;

  @ApiProperty({ required: false, type: () => ReferralDto })
  @IsOptional()
  @IsUUID()
  referral?: string;
}

export class AccountDto extends IntersectionType(BaseDto, AccountBaseDto) implements IAccount {}
