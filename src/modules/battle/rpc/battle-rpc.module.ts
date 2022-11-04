import { Module } from '@nestjs/common';
import { BattleRpcController } from './battle-rpc.controller';
import { BattleServiceModule } from '../service/battle.service.module';

@Module({
  imports: [BattleServiceModule],
  controllers: [BattleRpcController],
})
export class BattleRpcModule {}
