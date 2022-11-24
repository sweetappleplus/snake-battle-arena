import { Module } from '@nestjs/common';
import { ScoreStatsRpcModule } from './rpc/score-stats-rpc.module';
import { ScoreStatsServiceModule } from './service/score-stats.service.module';

@Module({
  imports: [ScoreStatsServiceModule, ScoreStatsRpcModule],
})
export class ScoreStatsModule {}
