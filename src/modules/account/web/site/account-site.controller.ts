import { Body, Controller, Get, Inject, Patch, Post, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { IAccountService } from '../../service/account.service.interface';
import { AccountMethod } from 'lib/decorators/account-method.decorator';
import { AccountDto } from 'lib/dto/models/account.dto';
import { AccountSiteUpdateDto } from '../../dto/account.update.dto';
import { IAccount } from 'lib/interfaces/models/account.interface';
import { Method } from 'lib/decorators/method.decorator';
import { plainModelToClass } from 'lib/utils/helpers/entity.helper';
import { Lang } from 'lib/enums/common.enums';
import { AccountRegistrationDto } from '../../dto/account.registration.dto';
import { AccountLoginConfirmDto, AccountLoginDto } from '../../dto/account.login.dto';
import { AccountTokensDto } from '../../dto/account.tokens.dto';
import { NonceWithMessageDto } from 'lib/dto/models/nonce.dto';
import { TokenFieldDto } from 'lib/dto/token-field.dto';
import { Account } from '../../service/account.entity';

@ApiBearerAuth()
@ApiTags('account')
@Controller('account')
export class AccountSiteController {
  constructor(@Inject('IAccountService') private readonly service: IAccountService) {}

  @Post('registration')
  @Method({ response: { status: 201, type: AccountDto } })
  async registration(@Req() req: Request, @Body() dto: AccountRegistrationDto): Promise<AccountDto> {
    const result = await this.service.create({ ...dto, lang: req.language as Lang });
    return plainModelToClass(AccountDto, result);
  }

  @Get()
  @AccountMethod({ response: { status: 200, type: AccountDto } })
  getAccount(@Req() req: Request): IAccount {
    return plainModelToClass(AccountDto, req.account);
  }

  @Patch()
  @AccountMethod({ response: { status: 200, type: AccountDto } })
  async patch(@Req() req: Request, @Body() dto: AccountSiteUpdateDto): Promise<AccountDto> {
    const result = await this.service.updateOne({ id: req.account.id }, dto);
    return plainModelToClass(AccountDto, result);
  }

  @Post('withdraw')
  @AccountMethod({ response: { status: 200, type: AccountDto } })
  async withdraw(@Req() req: Request) {
    return this.service.withdrawBalance(req.account as Account);
  }

  @Post('nonce')
  @Method({ response: { status: 201, type: NonceWithMessageDto } })
  async login(@Req() req: Request, @Body() dto: AccountLoginDto): Promise<NonceWithMessageDto> {
    const result = await this.service.createNonce({ ...dto, lang: req.language as Lang });
    return plainModelToClass(NonceWithMessageDto, result);
  }

  @Post('login')
  @Method({ response: { status: 201, type: AccountTokensDto } })
  async loginConfirm(@Req() req: Request, @Body() dto: AccountLoginConfirmDto): Promise<AccountTokensDto> {
    const result = await this.service.login({ ...dto, ip: req.clientIp, userAgent: req.userAgent });
    return plainModelToClass(AccountTokensDto, result);
  }

  @Post('logout')
  @AccountMethod({ response: { status: 200 } })
  async logout(@Req() req: Request): Promise<void> {
    await this.service.logout({ account: req.account, userAgent: req.userAgent });
  }

  @Post('refresh-token')
  @Method({ response: { status: 201, type: AccountTokensDto } })
  async refreshToken(@Req() req: Request, @Body() dto: TokenFieldDto): Promise<AccountTokensDto> {
    const result = await this.service.refresh({ ...dto, userAgent: req.userAgent, ip: req.clientIp });
    return plainModelToClass(AccountTokensDto, result);
  }
}
