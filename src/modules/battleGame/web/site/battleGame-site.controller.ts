import { Body, Controller, Inject, Param, Put, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { plainModelToClass } from 'lib/utils/helpers/entity.helper';
import { IBattleGameService } from '../../service/battleGame.service.interface';
import { BattleGameSiteDto } from '../../../../lib/dto/models/battleGame.dto';
import { IdFieldDto } from '../../../../lib/dto/id-field.dto';
import { AccountMethod } from '../../../../lib/decorators/account-method.decorator';
import { BattleGameFinishDto } from '../../dto/battleGame.finish.dto';
import { Account } from '../../../account/service/account.entity';
import { IBattleGameSite } from '../../../../lib/interfaces/models/battleGame.interface';

@ApiBearerAuth()
@ApiTags('battle-game')
@Controller('battle-game')
export class BattleGameSiteController {
  constructor(@Inject('IBattleGameService') private readonly service: IBattleGameService) {}

  @Put('start/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameSiteDto } })
  async start(@Req() req: Request, @Param() param: IdFieldDto): Promise<IBattleGameSite> {
    const result = await this.service.start({ ...param, account: req.account.id });
    return plainModelToClass(BattleGameSiteDto, result);
  }

  @Put('score/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameSiteDto } })
  async score(@Req() req: Request, @Param() param: IdFieldDto): Promise<IBattleGameSite> {
    const result = await this.service.score({ ...param, account: req.account.id });
    return plainModelToClass(BattleGameSiteDto, result);
  }

  @Put('finish/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameSiteDto } })
  async finish(
    @Req() req: Request,
    @Body() dto: BattleGameFinishDto,
    @Param() param: IdFieldDto,
  ): Promise<IBattleGameSite> {
    const result = await this.service.finish({ ...dto, ...param }, req.account as Account);
    return plainModelToClass(BattleGameSiteDto, result);
  }
}
