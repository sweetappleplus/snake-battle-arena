import { Controller, Inject } from '@nestjs/common';
import { IBattleGameService } from '../service/battleGame.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { BattleGameCreateDto } from '../dto/battleGame.create.dto';
import { BattleGameDto } from '../../../lib/dto/models/battleGame.dto';
import { plainToClass } from 'class-transformer';
import { IPaginateResult } from '../../../lib/interfaces/paginate.interface';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';
import { BattleGamePaginateDto, BattleGameQueryDto } from '../dto/battleGame.query.dto';
import { queryPaginateParser } from '../../../lib/utils/helpers/entity.helper';

@Controller()
export class BattleGameRpcController {
  constructor(@Inject('IBattleGameService') private readonly service: IBattleGameService) {}

  @CatcherMessagePattern(BattleGamePattern.CREATE)
  async create(dto: BattleGameCreateDto): Promise<IBattleGame> {
    const battleGame = await this.service.create(dto);
    return plainToClass(BattleGameDto, battleGame);
  }

  @CatcherMessagePattern(BattleGamePattern.FIND_WITH_PAGINATE)
  findWithPaginate(dto: BattleGamePaginateDto): Promise<IPaginateResult<IBattleGame>> {
    const { model, paginate } = queryPaginateParser(dto, BattleGameQueryDto);
    return this.service.find(model, paginate);
  }
}
