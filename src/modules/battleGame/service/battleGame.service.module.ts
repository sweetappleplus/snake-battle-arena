import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';
import { BattleGame } from './battleGame.entity';
import { BattleGameService } from './battleGame.service';
import { BATTLE_GAME_CLIENT } from '../battleGame.constants';

@Module({
  imports: [TypeOrmModule.forFeature([BattleGame]), RabbitModule(BATTLE_GAME_CLIENT)],
  providers: [{ provide: 'IBattleGameService', useClass: BattleGameService }],
  exports: [{ provide: 'IBattleGameService', useClass: BattleGameService }],
})
export class BattleGameServiceModule {}
