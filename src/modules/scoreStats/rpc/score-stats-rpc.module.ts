import { Module } from '@nestjs/common';
import { ScoreStatsServiceModule } from '../service/score-stats.service.module';
import { ScoreStatsRpcController } from './score-stats-rpc.controller';

@Module({
  imports: [ScoreStatsServiceModule],
  controllers: [ScoreStatsRpcController],
})
export class ScoreStatsRpcModule {}
