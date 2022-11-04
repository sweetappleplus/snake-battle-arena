import {
  INonce,
  INonceBase,
  INonceCreate,
  INonceMessage,
  INonceValidate,
  INonceWithMessage,
} from '../../interfaces/models/nonce.interface';
import { ApiProperty, IntersectionType, OmitType, PickType } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, ValidateNested } from 'class-validator';
import { WalletAddressFieldDto } from 'lib/dto/wallet-address-field.dto';
import { LangFieldDto } from 'lib/dto/lang-field.dto';
import { BaseDto } from '../base.dto';

export class NonceBaseDto extends IntersectionType(WalletAddressFieldDto, LangFieldDto) implements INonceBase {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MaxLength(1000)
  value: string;
}

export class NonceDto extends IntersectionType(NonceBaseDto, BaseDto) implements INonce {}

export class NonceMessageDto extends PickType(NonceBaseDto, ['value'] as const) implements INonceMessage {
  @Expose()
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;
}

export class NonceWithMessageDto extends NonceDto implements INonceWithMessage {
  @ValidateNested()
  @Type(() => NonceMessageDto)
  @ApiProperty({ type: NonceMessageDto })
  message: NonceMessageDto;
}

export class NonceCreateDto extends IntersectionType(WalletAddressFieldDto, LangFieldDto) implements INonceCreate {}

export class NonceValidateDto extends OmitType(NonceBaseDto, ['lang'] as const) implements INonceValidate {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  signature: string;
}
