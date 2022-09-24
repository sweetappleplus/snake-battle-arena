import { Controller, Inject } from '@nestjs/common';
import { IBattleGameService } from '../service/battleGame.service.interface';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { BattleGamePattern } from '../../../lib/enums/models/battleGame.enums';
import { BattleGameCreateDto } from '../dto/battleGame.create.dto';
import { BattleGameDto } from '../../../lib/dto/models/battleGame.dto';
import { plainToClass } from 'class-transformer';

@Controller()
export class BattleGameRpcController {
  constructor(@Inject('IBattleGameService') private readonly service: IBattleGameService) {}

  @CatcherMessagePattern(BattleGamePattern.CREATE)
  async create(dto: BattleGameCreateDto): Promise<BattleGameDto> {
    const battleGame = await this.service.create(dto);
    return plainToClass(BattleGameDto, battleGame);
  }
}
