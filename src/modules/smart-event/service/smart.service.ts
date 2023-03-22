import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from 'lib/services/base/base.service';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ISmartEvent } from 'lib/interfaces/models/smart-event.interface';
import { SmartEvent } from './smart-event.entity';
import { SMART_EVENT_CLIENT } from '../smart-event.constants';
import { ISmartEventService } from './smart.service.interface';

@Injectable()
export class SmartEventService extends BaseService<ISmartEvent, SmartEvent> implements ISmartEventService {
  constructor(
    @InjectRepository(SmartEvent) protected repository: Repository<SmartEvent>,
    @Inject(SMART_EVENT_CLIENT) protected client: ClientProxy,
  ) {
    super();
  }
}
