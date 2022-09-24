import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';
import { Battle } from './battle.entity';
import { BattleService } from './battle.service';
import { BATTLE_CLIENT } from '../battle.constants';

@Module({
  imports: [TypeOrmModule.forFeature([Battle]), RabbitModule(BATTLE_CLIENT)],
  providers: [{ provide: 'IBattleService', useClass: BattleService }],
  exports: [{ provide: 'IBattleService', useClass: BattleService }],
})
export class BattleServiceModule {}
