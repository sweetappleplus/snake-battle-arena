import { Body, Controller, Get, Inject, Param, Post, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { plainModelToClass } from 'lib/utils/helpers/entity.helper';
import { IBattleGameService } from '../../service/battleGame.service.interface';
import { BattleGameDto } from '../../../../lib/dto/models/battleGame.dto';
import { BattleGameQueryByBattleDto, BattleGameQueryDto } from '../../dto/battleGame.query.dto';
import { IdFieldDto } from '../../../../lib/dto/id-field.dto';
import { AccountMethod } from '../../../../lib/decorators/account-method.decorator';
import { BattleGameFinishDto } from '../../dto/battleGame.finish.dto';
import { Account } from '../../../account/service/account.entity';

@ApiBearerAuth()
@ApiTags('battleGame')
@Controller('battleGame')
export class BattleGameSiteController {
  constructor(@Inject('IBattleGameService') private readonly service: IBattleGameService) {}

  @Get('')
  @AccountMethod({ response: { status: 201, type: BattleGameDto } })
  async find(@Req() req: Request, @Query() dto: BattleGameQueryDto): Promise<BattleGameDto> {
    const result = await this.service.find({ ...dto, account: req.account.id });
    return plainModelToClass(BattleGameDto, result);
  }

  @Get('listByBattle')
  @AccountMethod({ response: { status: 201, type: BattleGameDto } })
  async findByBattle(@Req() req: Request, @Query() dto: BattleGameQueryByBattleDto): Promise<BattleGameDto> {
    const result = await this.service.find({ ...dto, account: req.account.id });
    return plainModelToClass(BattleGameDto, result);
  }

  @Post('start/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameDto } })
  async start(@Req() req: Request, @Param() param: IdFieldDto): Promise<BattleGameDto> {
    const result = await this.service.start({ ...param, account: req.account.id });
    return plainModelToClass(BattleGameDto, result);
  }

  @Post('score/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameDto } })
  async score(@Req() req: Request, @Param() param: IdFieldDto): Promise<BattleGameDto> {
    const result = await this.service.score({ ...param, account: req.account.id });
    return plainModelToClass(BattleGameDto, result);
  }

  @Post('finish/:id')
  @AccountMethod({ response: { status: 201, type: BattleGameDto } })
  async finish(
    @Req() req: Request,
    @Body() dto: BattleGameFinishDto,
    @Param() param: IdFieldDto,
  ): Promise<BattleGameDto> {
    const result = await this.service.finish({ ...dto, ...param }, req.account as Account);
    return plainModelToClass(BattleGameDto, result);
  }

  //
  // @Post(':id')
  // @Method({ response: { status: 201, type: BattleDto } })
  // async createBattleFromList(@Req() req: Request, @Param() dto: BattleListCreateDto): Promise<BattleDto> {
  //   const result = await this.service.createBattleFromList({ ...dto, account: req.account as Account });
  //   return plainModelToClass(BattleDto, result);
  // }
}
