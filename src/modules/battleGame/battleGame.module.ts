import { Module } from '@nestjs/common';
import { BattleGameRpcModule } from './rpc/battleGame-rpc.module';
import { BattleGameSiteModule } from './web/site/battleGame-site.module';

@Module({
  imports: [BattleGameRpcModule, BattleGameSiteModule],
})
export class BattleGameModule {}
