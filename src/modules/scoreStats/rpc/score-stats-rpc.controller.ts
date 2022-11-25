import { Controller, Inject } from '@nestjs/common';
import { CatcherMessagePattern } from 'lib/decorators/catcher-message-pattern.decorator';
import { IScoreStatsService } from '../service/score-stats.service.interface';
import { ScoreStatsPattern } from '../../../lib/enums/models/score-stats.enums';
import { ScoreStatsCreateDto } from '../dto/score-stats.create.dto';
import { IScoreStats } from '../../../lib/interfaces/models/score-stats.interface';

@Controller()
export class ScoreStatsRpcController {
  constructor(@Inject('IScoreStatsService') private readonly service: IScoreStatsService) {}

  @CatcherMessagePattern(ScoreStatsPattern.CREATE)
  create(dto: ScoreStatsCreateDto): Promise<IScoreStats> {
    return this.service.create(dto);
  }
}
