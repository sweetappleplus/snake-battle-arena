import { Controller } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CatcherExternalEventPattern } from '../../lib/decorators/catcher-event-pattern.decorator';
import { SmartStatsEventPattern } from '../../lib/enums/models/smart-stats.enums';
import { ISmartEvent } from 'lib/interfaces/models/eth-event.interface';

@Controller()
export class ExternalSubscriberController {
  constructor(private eventEmitter: EventEmitter2) {}

  @CatcherExternalEventPattern(SmartStatsEventPattern.NEW)
  externalTransaction(dto: ISmartEvent) {
    switch (dto.event) {
      case 'DepositBalance':
        this.eventEmitter.emit(SmartStatsEventPattern.DEPOSIT_BALANCE, dto);
        break;
      default:
        this.eventEmitter.emit(SmartStatsEventPattern.NEW, dto);
        break;
    }
  }
}
