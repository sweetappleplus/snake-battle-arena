import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Inject, Param, Post, Req } from '@nestjs/common';
import { ITransactionService } from '../service/transaction.service.interface';
import { AccountMethod } from '../../../lib/decorators/account-method.decorator';
import { Request } from 'express';
import { plainModelToClass } from '../../../lib/utils/helpers/entity.helper';
import { TransactionDto } from '../../../lib/dto/models/transaction.dto';
import { TransactionWithdrawDto } from '../dto/transaction.withdraw.dto';
import { Account } from '../../account/service/account.entity';
import { IdFieldDto } from '../../../lib/dto/id-field.dto';
import * as _ from 'lodash';

@ApiBearerAuth()
@ApiTags('transaction')
@Controller('transaction')
export class TransactionSiteController {
  constructor(@Inject('ITransactionService') private readonly service: ITransactionService) {}

  @Get('current')
  @AccountMethod({ response: { status: 201, type: TransactionDto } })
  async notSuccessTransaction(@Req() req: Request): Promise<TransactionDto> {
    const result = await this.service.notSuccessTransaction(req.account as Account);
    return _.isEmpty(result) ? null : plainModelToClass(TransactionDto, result);
  }

  @Get(':id')
  @AccountMethod({ response: { status: 201, type: TransactionDto } })
  async get(@Param() dto: IdFieldDto): Promise<TransactionDto> {
    const result = await this.service.findOne(dto);
    return plainModelToClass(TransactionDto, result);
  }

  @Post('withdraw')
  @AccountMethod({ response: { status: 201, type: TransactionDto } })
  async find(@Req() req: Request, @Body() dto: TransactionWithdrawDto): Promise<TransactionDto> {
    const result = await this.service.withdraw(dto, req.account as Account);
    return plainModelToClass(TransactionDto, result);
  }
}
