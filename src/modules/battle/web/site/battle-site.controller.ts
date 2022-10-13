import { Body, Controller, Get, Inject, Param, Post, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { plainModelToClass } from 'lib/utils/helpers/entity.helper';
import { IBattleService } from '../../service/battle.service.interface';
import { BattleDto } from '../../../../lib/dto/models/battle.dto';
import { BattleListDto } from '../../dto/battle.list.dto';
import { Account } from '../../../account/service/account.entity';
import { BattleAutoCreateDto } from '../../dto/battle.auto-create.dto';
import { BattleListCreateDto } from '../../dto/battle.list-create.dto';
import { AccountMethod } from '../../../../lib/decorators/account-method.decorator';

@ApiBearerAuth()
@ApiTags('battle')
@Controller('battle')
export class BattleSiteController {
  constructor(@Inject('IBattleService') private readonly service: IBattleService) {}

  @Get('list')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async list(@Req() req: Request, @Body() dto: BattleListDto): Promise<BattleDto> {
    const result = await this.service.listBattles({ ...dto, account: req.account as Account });
    return plainModelToClass(BattleDto, result);
  }

  @Post('auto')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async autoBattle(@Req() req: Request, @Body() dto: BattleAutoCreateDto): Promise<BattleDto> {
    const result = await this.service.createAutoBattle({ ...dto, account: req.account as Account });
    return plainModelToClass(BattleDto, result);
  }

  @Post(':id')
  @AccountMethod({ response: { status: 201, type: BattleDto } })
  async createBattleFromList(@Req() req: Request, @Param() dto: BattleListCreateDto): Promise<BattleDto> {
    const result = await this.service.createBattleFromList({ ...dto, account: req.account as Account });
    return plainModelToClass(BattleDto, result);
  }
}
