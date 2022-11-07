import { IBattleGameEntityQuery } from '../service/battleGame.service.interface';
import { IdFieldQueryDto } from '../../../lib/dto/id-field.query.dto';
import { ApiProperty, IntersectionType, PickType } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PaginateDto } from '../../../lib/dto/paginate.dto';
import { IPaginateOptions } from '../../../lib/interfaces/paginate.interface';
import { BaseServiceOptionsDto } from '../../../lib/dto/base.service.options.dto';
import { StringToBoolean } from '../../../lib/utils/transform.utils';

export class BattleGameQueryDto extends IdFieldQueryDto implements IBattleGameEntityQuery {
  @ApiProperty({ required: false })
  @StringToBoolean()
  @IsOptional()
  @IsString()
  battle?: string;

  @ApiProperty({ required: false })
  @StringToBoolean()
  @IsBoolean()
  @IsOptional()
  @Type(() => Boolean)
  winner?: boolean;

  @ApiProperty({ required: false })
  @StringToBoolean()
  @IsBoolean()
  @IsOptional()
  @Type(() => Boolean)
  finish?: boolean;

  @ApiProperty({ required: false })
  @IsBoolean()
  @StringToBoolean()
  @IsOptional()
  @Type(() => Boolean)
  leave?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  rating?: number;
}

export class BattleGameQueryByBattleDto extends PickType(BattleGameQueryDto, ['battle', 'leave'] as const) {}

export class BattleGamePaginateDto
  extends IntersectionType(BattleGameQueryDto, PaginateDto)
  implements IBattleGameEntityQuery, IPaginateOptions {}

export class BattleGameRPCQueryDto {
  @ValidateNested()
  @Type(() => BattleGameQueryDto)
  query: BattleGameQueryDto;

  @IsOptional()
  @Type(() => BaseServiceOptionsDto)
  @ValidateNested()
  options?: BaseServiceOptionsDto;
}
