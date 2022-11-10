import { Controller, Inject } from '@nestjs/common';
import { IBattleGameService } from '../service/battleGame.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { BattleGameCreateDto } from '../dto/battleGame.create.dto';
import { BattleGameDto } from '../../../lib/dto/models/battleGame.dto';
import { plainToClass } from 'class-transformer';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';
import { BattleGamePaginateDto, BattleGameQueryDto, BattleGameRPCQueryDto } from '../dto/battleGame.query.dto';
import { plainModelToClass, queryPaginateParser } from '../../../lib/utils/helpers/entity.helper';

@Controller()
export class BattleGameRpcController {
  constructor(@Inject('IBattleGameService') private readonly service: IBattleGameService) {}

  @CatcherMessagePattern(BattleGamePattern.CREATE)
  async create(dto: BattleGameCreateDto): Promise<IBattleGame> {
    const battleGame = await this.service.create(dto);
    return plainToClass(BattleGameDto, battleGame);
  }

  @CatcherMessagePattern(BattleGamePattern.FIND_ONE)
  async findOne({ query, options }: BattleGameRPCQueryDto): Promise<IBattleGame | undefined> {
    const game = await this.service.findOne(query, options);
    return plainModelToClass(BattleGameDto, game);
  }

  @CatcherMessagePattern(BattleGamePattern.FIND_WITH_PAGINATE)
  findWithPaginate(dto: BattleGamePaginateDto) {
    const { model, paginate } = queryPaginateParser(dto, BattleGameQueryDto);
    return this.service.find(model, paginate);
  }

  @CatcherMessagePattern(BattleGamePattern.FIND_MANY)
  findMany(dto: BattleGameQueryDto) {
    return this.service.findMany(dto);
  }
}
