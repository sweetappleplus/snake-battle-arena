import { Body, Controller, Get, Inject, Param, Patch, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AccountUpdateDto } from 'modules/account/dto/account.update.dto';
import { IAccountService } from '../../service/account.service.interface';
import { AccountDto } from 'lib/dto/models/account.dto';
import { IdFieldDto } from 'lib/dto/id-field.dto';
import { EmployeeMethod } from 'lib/decorators/employee-method.decorator';
import { AccountPaginateDto, AccountQueryDto } from '../../dto/account.query.dto';
import { IPaginateResult } from 'lib/interfaces/paginate.interface';
import { paginatePlainToClass, plainModelToClass, queryPaginateParser } from 'lib/utils/helpers/entity.helper';

@ApiBearerAuth()
@ApiTags('admin account')
@Controller('admin/account')
export class AccountAdminController {
  constructor(@Inject('IAccountService') private readonly service: IAccountService) {}

  @Get(':id')
  @EmployeeMethod({ response: { status: 201, type: AccountDto } })
  async get(@Param() dto: IdFieldDto): Promise<AccountDto> {
    const result = await this.service.findOne(dto);
    return plainModelToClass(AccountDto, result);
  }

  @Get()
  @EmployeeMethod({ paginate: AccountDto })
  async findWithPaginate(@Query() dto: AccountPaginateDto): Promise<IPaginateResult<AccountDto>> {
    const { model, paginate } = queryPaginateParser(dto, AccountQueryDto);
    const result = await this.service.find(model, paginate);
    return paginatePlainToClass(AccountDto, result);
  }

  @Patch(':id')
  @EmployeeMethod({ response: { status: 200, type: AccountDto } })
  async patchById(@Param() findDto: IdFieldDto, @Body() dto: AccountUpdateDto): Promise<AccountDto> {
    const result = await this.service.updateOne(findDto, dto);
    return plainModelToClass(AccountDto, result);
  }
}
