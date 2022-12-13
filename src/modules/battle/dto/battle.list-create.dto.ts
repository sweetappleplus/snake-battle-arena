import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';
import { IBattleCreateFromList } from '../service/battle.service.interface';

export class BattleListCreateDto implements Omit<IBattleCreateFromList, 'account'> {
  @IsUUID()
  @ApiProperty()
  id: string;
}
