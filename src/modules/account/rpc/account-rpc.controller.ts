import { Controller, Inject } from '@nestjs/common';
import { IAccountService } from '../service/account.service.interface';
import { AccountPattern } from 'lib/enums/models/account.enums';
import { CatcherMessagePattern } from 'lib/decorators/catcher-message-pattern.decorator';
import { IAccount } from 'lib/interfaces/models/account.interface';
import { queryPaginateParser } from 'lib/utils/helpers/entity.helper';
import { AccountPaginateDto, AccountQueryDto, AccountRPCQueryDto } from '../dto/account.query.dto';
import { AccountUpdateRPCDto } from '../dto/account.update.dto';
import { IPaginateResult } from 'lib/interfaces/paginate.interface';
import { plainToClass } from 'class-transformer';
import { AccountDto } from '../../../lib/dto/models/account.dto';

@Controller()
export class AccountRPCController {
  constructor(@Inject('IAccountService') private readonly service: IAccountService) {}

  @CatcherMessagePattern(AccountPattern.FIND_WITH_PAGINATE)
  findWithPaginate(dto: AccountPaginateDto): Promise<IPaginateResult<IAccount>> {
    const { model, paginate } = queryPaginateParser(dto, AccountQueryDto);
    return this.service.find(model, paginate);
  }

  @CatcherMessagePattern(AccountPattern.UPDATE_ONE)
  async updateById({ query, update }: AccountUpdateRPCDto): Promise<IAccount> {
    const account = await this.service.updateOne(query, update);
    return plainToClass(AccountDto, account);
  }

  @CatcherMessagePattern(AccountPattern.FIND_ONE_OR_EXCEPTION)
  findOneOrException({ query }: AccountRPCQueryDto): Promise<IAccount> {
    return this.service.findOneOrException(query);
  }

  @CatcherMessagePattern(AccountPattern.FIND_ONE)
  findOne({ query }: AccountRPCQueryDto): Promise<IAccount | undefined> {
    return this.service.findOne(query);
  }
}
