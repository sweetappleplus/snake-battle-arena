import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { IdFieldQueryDto } from '../../../lib/dto/id-field.query.dto';
import { IdsFieldQueryDto } from '../../../lib/dto/ids-field.query.dto';
import { IBattleEntityQuery, IBattleFindCommission, IBattleListEntityQuery } from '../service/battle.service.interface';
import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Currency } from '../../../lib/enums/common.enums';
import { PaginateDto } from '../../../lib/dto/paginate.dto';
import { IPaginateOptions } from '../../../lib/interfaces/paginate.interface';
import { BaseServiceOptionsDto } from '../../../lib/dto/base.service.options.dto';
import { StringToBoolean } from '../../../lib/utils/transform.utils';

export class BattleQueryDto
  extends IntersectionType(IdFieldQueryDto, IdsFieldQueryDto)
  implements IBattleListEntityQuery {
  @ApiProperty()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  amount?: number;

  @ApiProperty()
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { each: true })
  amounts?: number[];

  @ApiProperty({ enum: Currency, enumName: 'Currency' })
  @IsOptional()
  @IsEnum(Currency)
  currency?: Currency;

  @ApiProperty({ enum: Currency, enumName: 'Currency' })
  @IsOptional()
  @IsEnum(Currency, { each: true })
  currencies?: Currency[];
}

export class BattleRPCQueryDto {
  @ValidateNested()
  @Type(() => BattleQueryDto)
  query: BattleQueryDto;

  @IsOptional()
  @Type(() => BaseServiceOptionsDto)
  @ValidateNested()
  options?: BaseServiceOptionsDto;
}

export class BattleFindCommission implements IBattleFindCommission {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  account: string;

  @ApiProperty({ enum: Currency, enumName: 'Currency' })
  @IsNotEmpty()
  @IsEnum(Currency)
  currency: Currency;
}

export class BattlePaginateDto
  extends IntersectionType(BattleQueryDto, PaginateDto)
  implements IBattleEntityQuery, IPaginateOptions {}

export class BattleMyPaginateDto extends BattlePaginateDto implements IBattleEntityQuery, IPaginateOptions {
  @ApiProperty({ required: false })
  @IsOptional()
  @StringToBoolean()
  @IsBoolean()
  open?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @StringToBoolean()
  @IsBoolean()
  leave?: boolean;
}
