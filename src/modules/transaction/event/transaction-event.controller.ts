import { Controller, Inject } from '@nestjs/common';
import { ITransactionService } from '../service/transaction.service.interface';
import { SmartStatsEventPattern } from '../../../lib/enums/models/smart-stats.enums';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { CatcherEventPattern } from '../../../lib/decorators/catcher-event-pattern.decorator';

@Controller()
export class TransactionEventController {
  constructor(@Inject('ITransactionService') private readonly service: ITransactionService) {}

  @CatcherEventPattern(SmartStatsEventPattern.DEPOSIT_BALANCE)
  deposit(dto: ISmartEvent) {
    return this.service.depositBalance(dto);
  }
}
