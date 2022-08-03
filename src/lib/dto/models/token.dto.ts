import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { IsDate, IsEnum, IsIP, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { IToken, ITokenBase } from '../../interfaces/models/token.interface';
import { TokenEntityType } from '../../enums/models/token.enums';
import { BaseDto } from '../base.dto';

export class TokenBaseDto implements ITokenBase {
  @ApiProperty({ enum: TokenEntityType, enumName: 'TokenEntityType' })
  @IsNotEmpty()
  @IsEnum(TokenEntityType)
  entityType: TokenEntityType;

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  entity: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  hash: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  domain?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  userAgent: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsIP()
  ip: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  expires: Date;
}

export class TokenDto extends IntersectionType(BaseDto, TokenBaseDto) implements IToken {}
