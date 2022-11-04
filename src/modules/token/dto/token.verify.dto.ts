import { ITokenVerify } from 'lib/interfaces/models/token.interface';
import { IntersectionType, PickType } from '@nestjs/swagger';
import { TokenFieldDto } from 'lib/dto/token-field.dto';
import { TokenBaseDto } from 'lib/dto/models/token.dto';

export class TokenVerifyDto
  extends IntersectionType(TokenFieldDto, PickType(TokenBaseDto, ['userAgent'] as const))
  implements ITokenVerify {}
