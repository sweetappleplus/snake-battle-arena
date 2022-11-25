import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ScoreStats } from './score-stats.entity';
import { IScoreStatsCreate, IScoreStatsService } from './score-stats.service.interface';
import { BaseService } from '../../../lib/services/base/base.service';
import { IScoreStats } from '../../../lib/interfaces/models/score-stats.interface';

@Injectable()
export class ScoreStatsService extends BaseService<IScoreStats, ScoreStats> implements IScoreStatsService {
  constructor(@InjectRepository(ScoreStats) protected repository: Repository<ScoreStats>) {
    super();
  }

  create(data: IScoreStatsCreate): Promise<IScoreStats> {
    return this.repository.save(data);
  }
}
