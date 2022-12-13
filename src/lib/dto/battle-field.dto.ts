import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IBattleField } from '../interfaces/battle-field.interface';

export class BattleFieldDto implements IBattleField {
  @IsUUID()
  @ApiProperty()
  battle: string;
}
