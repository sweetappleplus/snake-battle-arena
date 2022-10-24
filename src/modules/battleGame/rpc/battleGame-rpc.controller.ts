import { Controller, Inject } from '@nestjs/common';
import { IBattleGameService } from '../service/battleGame.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { BattleGameCreateDto } from '../dto/battleGame.create.dto';
import { BattleGameDto } from '../../../lib/dto/models/battleGame.dto';
import { plainToClass } from 'class-transformer';
import { IBattleGame } from '../../../lib/interfaces/models/battleGame.interface';
import { BattleGameRPCQueryDto } from '../dto/battleGame.query.dto';
import { plainModelToClass } from '../../../lib/utils/helpers/entity.helper';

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
    // console.log('game', game);
    // return game;
  }
}
