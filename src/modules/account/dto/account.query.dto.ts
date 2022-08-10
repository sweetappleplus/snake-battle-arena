import { IAccountEntityQuery } from '../service/account.service.interface';
import { IntersectionType } from '@nestjs/swagger';
import { PaginateDto } from 'lib/dto/paginate.dto';
import { IPaginateOptions } from 'lib/interfaces/paginate.interface';
import { IdFieldQueryDto } from 'lib/dto/id-field.query.dto';
import { IdsFieldQueryDto } from 'lib/dto/ids-field.query.dto';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AccountQueryDto
  extends IntersectionType(IdFieldQueryDto, IdsFieldQueryDto)
  implements IAccountEntityQuery {}

export class AccountPaginateDto
  extends IntersectionType(AccountQueryDto, PaginateDto)
  implements IAccountEntityQuery, IPaginateOptions {}

export class AccountRPCQueryDto {
  @ValidateNested()
  @Type(() => AccountQueryDto)
  query: AccountQueryDto;
}
