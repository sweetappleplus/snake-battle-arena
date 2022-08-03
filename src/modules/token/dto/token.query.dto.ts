import { IntersectionType } from '@nestjs/swagger';
import { ITokenQuery } from '../service/token.service.interface';
import { IdFieldQueryDto } from 'lib/dto/id-field.query.dto';
import { IdsFieldQueryDto } from 'lib/dto/ids-field.query.dto';
import { TokenEntityType } from 'lib/enums/models/token.enums';
import { IsEnum, IsIP, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class TokenQueryDto extends IntersectionType(IdFieldQueryDto, IdsFieldQueryDto) implements ITokenQuery {
  @IsOptional()
  @IsUUID()
  entity?: string;

  @IsOptional()
  @IsEnum(TokenEntityType)
  entityType?: TokenEntityType;

  @IsString()
  @IsOptional()
  @MaxLength(5000)
  userAgent?: string;

  @IsOptional()
  @IsIP()
  ip?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  hash?: string;
}
