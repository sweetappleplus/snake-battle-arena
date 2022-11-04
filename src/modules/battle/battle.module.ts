import { Module } from '@nestjs/common';
import { BattleRpcModule } from './rpc/battle-rpc.module';
import { BattleSiteModule } from './web/site/battle-site.module';

@Module({
  imports: [BattleRpcModule, BattleSiteModule],
})
export class BattleModule {}
