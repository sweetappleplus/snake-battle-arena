import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Body, Controller, Inject, Post, Req } from '@nestjs/common';
import { ITransactionService } from '../service/transaction.service.interface';
import { AccountMethod } from '../../../lib/decorators/account-method.decorator';
import { Request } from 'express';
import { plainModelToClass } from '../../../lib/utils/helpers/entity.helper';
import { TransactionDto } from '../../../lib/dto/models/transaction.dto';
import { TransactionWithdrawDto } from '../dto/transaction.withdraw.dto';
import { Account } from '../../account/service/account.entity';

@ApiBearerAuth()
@ApiTags('transaction')
@Controller('transaction')
export class TransactionSiteController {
  constructor(@Inject('ITransactionService') private readonly service: ITransactionService) {}

  @Post('withdraw')
  @AccountMethod({ response: { status: 201, type: TransactionDto } })
  async find(@Req() req: Request, @Body() dto: TransactionWithdrawDto): Promise<TransactionDto> {
    const result = await this.service.withdraw(dto, req.account as Account);
    return plainModelToClass(TransactionDto, result);
  }
}
