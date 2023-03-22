import { Controller } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CatcherExternalEventPattern } from '../../lib/decorators/catcher-event-pattern.decorator';
import { SmartStatsEventPattern } from '../../lib/enums/models/smart-stats.enums';
import { ISmartEvent } from 'lib/interfaces/models/eth-event.interface';
import { AccountEventPattern } from '../../lib/enums/models/account.enums';
import { SmartEventType } from '../../lib/enums/models/smart-event.enums';
import { TransactionEventPattern } from '../../lib/enums/models/transaction.enums';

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
        this.eventEmitter.emit(TransactionEventPattern.CREATE_ORDER, dto);
        break;
      case SmartEventType.WITHDRAWAL:
        this.eventEmitter.emit(TransactionEventPattern.WITHDRAWAL, dto);
        break;
      // case SmartEventType.EXPIRED_ORDER:
      //   this.eventEmitter.emit(TransactionEventPattern.EXPIRED, dto);
      //   break;
      default:
        this.eventEmitter.emit(SmartStatsEventPattern.NEW, dto);
        break;
    }
  }
}
