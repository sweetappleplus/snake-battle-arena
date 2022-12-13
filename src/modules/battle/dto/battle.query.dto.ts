import { IntersectionType } from '@nestjs/swagger';
import { IdFieldQueryDto } from '../../../lib/dto/id-field.query.dto';
import { IdsFieldQueryDto } from '../../../lib/dto/ids-field.query.dto';
import { IBattleEntityQuery } from '../service/battle.service.interface';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class BattleQueryDto extends IntersectionType(IdFieldQueryDto, IdsFieldQueryDto) implements IBattleEntityQuery {}

export class BattleRPCQueryDto {
  @ValidateNested()
  @Type(() => BattleQueryDto)
  query: BattleQueryDto;
}
