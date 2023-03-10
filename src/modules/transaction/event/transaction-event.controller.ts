import { Controller, Inject } from '@nestjs/common';
import { ITransactionInit, ITransactionService } from '../service/transaction.service.interface';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { CatcherEventPattern } from '../../../lib/decorators/catcher-event-pattern.decorator';
import { TransactionEventPattern } from '../../../lib/enums/models/transaction.enums';

@Controller()
export class TransactionEventController {
  constructor(@Inject('ITransactionService') private readonly service: ITransactionService) {}

  @CatcherEventPattern(TransactionEventPattern.DEPOSIT)
  deposit(dto: ISmartEvent, account) {
    return this.service.depositBalance(dto, account);
  }

  @CatcherEventPattern(TransactionEventPattern.INIT_ORDER)
  initOrder(dto: ITransactionInit) {
    return this.service.initOrder(dto);
  }

  @CatcherEventPattern(TransactionEventPattern.CREATE_ORDER)
  createOrder(transactionHash: string) {
    return this.service.createdOrder(transactionHash);
  }

  @CatcherEventPattern(TransactionEventPattern.WITHDRAWAL)
  withdrawal(dto: ISmartEvent) {
    return this.service.withdrawal(dto);
  }
}
