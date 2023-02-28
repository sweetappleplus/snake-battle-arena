import { Body, Controller, Get, Inject, Param, Put, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { paginatePlainToClass, plainModelToClass, queryPaginateParser } from 'lib/utils/helpers/entity.helper';
import { IBattleService } from '../../service/battle.service.interface';
import { Account } from '../../../account/service/account.entity';
import { BattleAutoCreateDto } from '../../dto/battle.auto-create.dto';
import { BattleListCreateDto } from '../../dto/battle.list-create.dto';
import { AccountMethod } from '../../../../lib/decorators/account-method.decorator';
import { IdFieldDto } from '../../../../lib/dto/id-field.dto';
import { BattleMyPaginateDto, BattlePaginateDto, BattleQueryDto } from '../../dto/battle.query.dto';
import { IBattleInfoSite, IBattleOwnerSite, IBattleSite } from '../../../../lib/interfaces/models/battle.interface';
import { BattleSiteDto, BattleOwnerSiteDto, BattleInfoSiteDto } from '../../../../lib/dto/models/battle.dto';
import { IPaginateResult } from '../../../../lib/interfaces/paginate.interface';

@ApiBearerAuth()
@ApiTags('battle')
@Controller('battle')
export class BattleSiteController {
  constructor(@Inject('IBattleService') private readonly service: IBattleService) {}

  @Get('')
  @AccountMethod({ response: { status: 201, type: BattleSiteDto } })
  async battleList(@Req() req: Request, @Query() dto: BattlePaginateDto): Promise<IPaginateResult<IBattleSite>> {
    const { model, paginate } = queryPaginateParser(dto, BattleQueryDto);
    const result = await this.service.listBattles(model, paginate, req.account as Account);
    return paginatePlainToClass(BattleSiteDto, result);
  }

  @Get('my')
  @AccountMethod({ response: { status: 201, type: BattleSiteDto } })
  async battleOwnerList(
    @Req() req: Request,
    @Query() dto: BattleMyPaginateDto,
  ): Promise<IPaginateResult<IBattleOwnerSite>> {
    const { model, paginate } = queryPaginateParser(dto, BattleQueryDto);
    const result = await this.service.ownerBattles(model, paginate, req.account as Account);
    return paginatePlainToClass(BattleOwnerSiteDto, result);
  }

  @Get(':id')
  @AccountMethod({ response: { status: 201, type: BattleInfoSiteDto } })
  async getById(@Req() req: Request, @Param() dto: IdFieldDto): Promise<IBattleInfoSite> {
    const result = await this.service.getById(dto, req.account as Account);
    return plainModelToClass(BattleInfoSiteDto, result);
  }

  @Put('auto')
  @AccountMethod({ response: { status: 201, type: BattleInfoSiteDto } })
  async autoBattle(@Req() req: Request, @Body() dto: BattleAutoCreateDto): Promise<IBattleInfoSite> {
    const result = await this.service.createAutoBattle({ ...dto }, req.account as Account);
    return plainModelToClass(BattleInfoSiteDto, result);
  }

  @Put('/join/:id')
  @AccountMethod({ response: { status: 201, type: BattleInfoSiteDto } })
  async createBattleFromList(@Req() req: Request, @Param() dto: BattleListCreateDto): Promise<IBattleInfoSite> {
    const result = await this.service.createBattleFromList({ ...dto, account: req.account as Account });
    return plainModelToClass(BattleInfoSiteDto, result);
  }
}
