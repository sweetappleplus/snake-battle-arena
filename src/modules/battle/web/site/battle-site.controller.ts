import * as _ from 'lodash';
import { Body, Controller, Get, Inject, Param, Post, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { plainModelToClass, queryPaginateParser } from 'lib/utils/helpers/entity.helper';
import { IBattleService } from '../../service/battle.service.interface';
import { BattleDto } from '../../../../lib/dto/models/battle.dto';
import { BattleListDto } from '../../dto/battle.list.dto';
import { Account } from '../../../account/service/account.entity';
import { BattleAutoCreateDto } from '../../dto/battle.auto-create.dto';
import { BattleListCreateDto } from '../../dto/battle.list-create.dto';
import { AccountMethod } from '../../../../lib/decorators/account-method.decorator';
import { IdFieldDto } from '../../../../lib/dto/id-field.dto';
import { BattlePaginateDto, BattleQueryDto } from '../../dto/battle.query.dto';

@ApiBearerAuth()
@ApiTags('battle')
@Controller('battle')
export class BattleSiteController {
  constructor(@Inject('IBattleService') private readonly service: IBattleService) {}

  @Get('list')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async list(@Req() req: Request, @Query() dto: BattleListDto): Promise<BattleDto> {
    const result = await this.service.listBattles({ ...dto });
    return plainModelToClass(BattleDto, result);
  }

  @Get('')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async many(@Req() req: Request, @Query() dto: BattlePaginateDto): Promise<BattleDto> {
    const { model, paginate } = queryPaginateParser(dto, BattleQueryDto);
    const result = await this.service.manyBattles(model, paginate, req.account as Account);
    return plainModelToClass(BattleDto, result);
  }

  @Get('my')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async myBattles(@Req() req: Request, @Query() dto: BattleQueryDto): Promise<BattleDto[]> {
    const result = await this.service.myBattles(dto, req.account as Account);
    return _.map(result, (doc) => plainModelToClass(BattleDto, doc));
    // return plainModelToClass(BattleDto, result);
  }

  @Get(':id')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async getById(@Req() req: Request, @Param() dto: IdFieldDto): Promise<BattleDto> {
    const result = await this.service.getById(dto, req.account as Account);
    return plainModelToClass(BattleDto, result);
  }

  @Post('auto')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async autoBattle(@Req() req: Request, @Body() dto: BattleAutoCreateDto): Promise<BattleDto> {
    const result = await this.service.createAutoBattle({ ...dto }, req.account as Account);
    return plainModelToClass(BattleDto, result);
  }

  @Post(':id')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async createBattleFromList(@Req() req: Request, @Param() dto: BattleListCreateDto): Promise<BattleDto> {
    const result = await this.service.createBattleFromList({ ...dto, account: req.account as Account });
    return plainModelToClass(BattleDto, result);
  }
}
