import { Controller } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CatcherExternalEventPattern } from '../../lib/decorators/catcher-event-pattern.decorator';
import { SmartStatsEventPattern } from '../../lib/enums/models/smart-stats.enums';
import { ISmartEvent } from 'lib/interfaces/models/eth-event.interface';
import { AccountEventPattern } from '../../lib/enums/models/account.enums';
import { SmartEventType } from '../../lib/enums/models/smart-event.enums';
import { TransactionEventPattern } from '../../lib/enums/models/transaction.enums';
import { ITransactionInit } from '../transaction/service/transaction.service.interface';

@Controller()
export class ExternalSubscriberController {
  constructor(private eventEmitter: EventEmitter2) {}

  @CatcherExternalEventPattern(SmartStatsEventPattern.NEW)
  externalTransaction(dto: ISmartEvent) {
    switch (dto.event) {
      case SmartEventType.DEPOSIT_BALANCE:
        this.eventEmitter.emit(AccountEventPattern.DEPOSIT, dto);
        break;
      case SmartEventType.CREATE_ORDER:
        this.eventEmitter.emit(TransactionEventPattern.CREATE_ORDER, dto.transactionHash);
        break;
      case SmartEventType.WITHDRAWAL:
        this.eventEmitter.emit(TransactionEventPattern.WITHDRAWAL, dto);
        break;
      default:
        this.eventEmitter.emit(SmartStatsEventPattern.NEW, dto);
        break;
    }
  }

  @CatcherExternalEventPattern(TransactionEventPattern.INIT_ORDER)
  initOrder(dto: ITransactionInit) {
    this.eventEmitter.emit(TransactionEventPattern.INIT_ORDER, dto);
  }

  @CatcherExternalEventPattern(TransactionEventPattern.CREATE_ORDER)
  createdOrder(transactionHash: string) {
    this.eventEmitter.emit(TransactionEventPattern.CREATE_ORDER, transactionHash);
  }
}
