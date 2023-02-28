import { IScoreStats } from '../../../lib/interfaces/models/score-stats.interface';

export interface IScoreStatsService {
  create(data: IScoreStatsCreate): Promise<IScoreStats>;
}

export interface IScoreStatsCreate {
  battle: string;
  battleGame: string;
  account: string;
  score: number;
}
