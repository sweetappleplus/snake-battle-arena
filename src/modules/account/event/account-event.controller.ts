import { Controller, Inject } from '@nestjs/common';
import { CatcherEventPattern } from '../../../lib/decorators/catcher-event-pattern.decorator';
import { ISmartEvent } from '../../../lib/interfaces/models/eth-event.interface';
import { IAccountService } from '../service/account.service.interface';
import { AccountEventPattern } from '../../../lib/enums/models/account.enums';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { TransactionEventPattern } from '../../../lib/enums/models/transaction.enums';

@Controller()
export class AccountEventController {
  constructor(
    @Inject('IAccountService') private readonly service: IAccountService,
    private eventEmitter: EventEmitter2,
  ) {}

  @CatcherEventPattern(AccountEventPattern.DEPOSIT)
  async deposit(dto: ISmartEvent) {
    const account = await this.service.depositBalance(dto);
    this.eventEmitter.emit(TransactionEventPattern.DEPOSIT, dto, account);
  }
}
