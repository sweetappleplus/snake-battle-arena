import { TransactionBaseDto } from '../../../lib/dto/models/transaction.dto';
import { ITransactionCreate } from '../service/transaction.service.interface';

export class TransactionCreateDto extends TransactionBaseDto implements ITransactionCreate {}
