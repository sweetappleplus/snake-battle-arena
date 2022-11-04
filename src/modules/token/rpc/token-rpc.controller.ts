import { Controller, Inject } from '@nestjs/common';
import { ITokenService } from '../service/token.service.interface';
import { TokenCreateDto } from '../dto/token.create.dto';
import { TokenQueryDto } from '../dto/token.query.dto';
import { TokenPattern } from 'lib/enums/models/token.enums';
import { IEntityTokens } from 'lib/interfaces/models/token.interface';
import { CatcherMessagePattern } from 'lib/decorators/catcher-message-pattern.decorator';
import { TokenVerifyDto } from '../dto/token.verify.dto';
import { TokenRefreshDto } from '../dto/token.refresh.dto';

@Controller()
export class TokenRPCController {
  constructor(@Inject('ITokenService') private readonly service: ITokenService) {}

  @CatcherMessagePattern(TokenPattern.CREATE)
  create(dto: TokenCreateDto): Promise<IEntityTokens> {
    return this.service.createEntityTokens(dto);
  }

  @CatcherMessagePattern(TokenPattern.VERIFY)
  verify(dto: TokenVerifyDto): Promise<IEntityTokens> {
    return this.service.verify(dto);
  }

  @CatcherMessagePattern(TokenPattern.REFRESH)
  recreate(dto: TokenRefreshDto): Promise<IEntityTokens> {
    return this.service.refresh(dto);
  }

  @CatcherMessagePattern(TokenPattern.DELETE)
  delete(dto: TokenQueryDto): Promise<void> {
    return this.service.delete(dto);
  }
}
