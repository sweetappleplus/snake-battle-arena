import { Controller, Inject } from '@nestjs/common';
import { ITransactionService } from '../service/transaction.service.interface';
import { TransactionCreateDto } from '../dto/transaction.create.dto';
import { CatcherMessagePattern } from '../../../lib/decorators/catcher-message-pattern.decorator';
import { TransactionPattern } from '../../../lib/enums/models/transaction.enums';
import { TransactionDto } from '../../../lib/dto/models/transaction.dto';
import { plainModelToClass } from '../../../lib/utils/helpers/entity.helper';
import { TransactionRPCQueryDto } from '../dto/transaction.query';

@Controller()
export class TransactionRpcController {
  constructor(@Inject('ITransactionService') private readonly service: ITransactionService) {}

  @CatcherMessagePattern(TransactionPattern.CREATE)
  async create(dto: TransactionCreateDto): Promise<TransactionDto> {
    const transaction = await this.service.create(dto);
    return plainModelToClass(TransactionDto, transaction);
  }

  @CatcherMessagePattern(TransactionPattern.FIND_ONE)
  async findOne({ query, options }: TransactionRPCQueryDto): Promise<TransactionDto> {
    const transaction = await this.service.findOne(query, options);
    return plainModelToClass(TransactionDto, transaction);
  }
}
