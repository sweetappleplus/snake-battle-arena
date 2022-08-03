import { ITokenRefresh } from 'lib/interfaces/models/token.interface';
import { IntersectionType, PickType } from '@nestjs/swagger';
import { TokenFieldDto } from 'lib/dto/token-field.dto';
import { TokenBaseDto } from 'lib/dto/models/token.dto';

export class TokenRefreshDto
  extends IntersectionType(TokenFieldDto, PickType(TokenBaseDto, ['userAgent', 'ip'] as const))
  implements ITokenRefresh {}
