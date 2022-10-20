import { IdFieldDto } from '../../../lib/dto/id-field.dto';
import { IBattleGameFinish } from '../service/battleGame.service.interface';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class BattleGameFinishDto extends IdFieldDto implements IBattleGameFinish {
  @ApiProperty()
  @IsString()
  score: string;

  @ApiProperty()
  @IsNumber()
  duration: number;
}
