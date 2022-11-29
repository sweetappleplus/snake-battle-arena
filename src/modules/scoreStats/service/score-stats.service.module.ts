import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RabbitModule } from 'lib/modules/rabbit/rabbit.module';
import { ScoreStatsService } from './score-stats.service';
import { SCORE_STATS_CLIENT } from '../score-stats.constants';
import { ScoreStats } from './score-stats.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ScoreStats]), RabbitModule(SCORE_STATS_CLIENT)],
  providers: [{ provide: 'IScoreStatsService', useClass: ScoreStatsService }],
  exports: [{ provide: 'IScoreStatsService', useClass: ScoreStatsService }],
})
export class ScoreStatsServiceModule {}
