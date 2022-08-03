import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IAccountUpdate } from '../service/account.service.interface';
import { Lang } from 'lib/enums/common.enums';
import { IsMobilePhone } from 'lib/utils/validate.utils';
import { StringToBoolean } from 'lib/utils/transform.utils';
import { AccountRPCQueryDto } from './account.query.dto';
import { Type } from 'class-transformer';

export class AccountSiteUpdateDto implements IAccountUpdate {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @Length(3, 152)
  fullName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @IsMobilePhone()
  phone?: string;

  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  avatar?: string;

  @ApiProperty({ enum: Lang, enumName: 'Lang' })
  @IsOptional()
  @IsEnum(Lang)
  lang?: Lang;
}

export class AccountUpdateDto extends AccountSiteUpdateDto implements IAccountUpdate {
  @ApiProperty({ required: false })
  @IsEmail()
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @StringToBoolean()
  @IsBoolean()
  active?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @StringToBoolean()
  @IsBoolean()
  blocked?: boolean;
}

export class AccountUpdateRPCDto extends AccountRPCQueryDto {
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => AccountUpdateDto)
  update: AccountUpdateDto;
}
