import { Module } from '@nestjs/common';
import { BattleGameRpcController } from './battleGame-rpc.controller';
import { BattleGameServiceModule } from '../service/battleGame.service.module';

@Module({
  imports: [BattleGameServiceModule],
  controllers: [BattleGameRpcController],
})
export class BattleGameRpcModule {}
