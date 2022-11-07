import { ApiProperty, IntersectionType } from '@nestjs/swagger';
import { IdFieldQueryDto } from '../../../lib/dto/id-field.query.dto';
import { IdsFieldQueryDto } from '../../../lib/dto/ids-field.query.dto';
import { IBattleEntityQuery, IBattleFindCommission } from '../service/battle.service.interface';
import { IsEnum, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Currency } from '../../../lib/enums/common.enums';

export class BattleQueryDto extends IntersectionType(IdFieldQueryDto, IdsFieldQueryDto) implements IBattleEntityQuery {}

export class BattleRPCQueryDto {
  @ValidateNested()
  @Type(() => BattleQueryDto)
  query: BattleQueryDto;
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
