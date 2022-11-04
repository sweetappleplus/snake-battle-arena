import { IBattleGameFinish } from '../service/battleGame.service.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class BattleGameFinishDto implements Omit<IBattleGameFinish, 'id'> {
  @ApiProperty()
  @IsString()
  score: string;
}
