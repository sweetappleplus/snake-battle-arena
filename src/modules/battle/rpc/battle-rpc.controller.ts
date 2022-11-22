import { Controller, Inject } from '@nestjs/common';
import { IBattleService } from '../service/battle.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { BattlePattern } from '../../../lib/enums/models/battle.enums';
import { BattleUpdateRPCDto } from '../dto/battle.update.dto';
import { IBattle } from '../../../lib/interfaces/models/battle.interface';
import { BattleFindCommission, BattleRPCQueryDto } from '../dto/battle.query.dto';

@Controller()
export class BattleRpcController {
  constructor(@Inject('IBattleService') private readonly service: IBattleService) {}

  @CatcherMessagePattern(BattlePattern.UPDATE_ONE)
  updateOne({ query, update }: BattleUpdateRPCDto): Promise<IBattle> {
    return this.service.updateOne(query, update);
  }

  @CatcherMessagePattern(BattlePattern.FIND_ONE)
  findOne({ query, options }: BattleRPCQueryDto): Promise<IBattle | undefined> {
    return this.service.findOne(query, options);
  }

  @CatcherMessagePattern(BattlePattern.FIND_COMMISSION)
  findMany(dto: BattleFindCommission): Promise<number> {
    return this.service.findCommission(dto);
  }
}
