import { Module } from '@nestjs/common';
import { TokenService } from './token.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Token } from 'modules/token/service/token.entity';

@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({ secret: configService.get('tokens.secret') }),
    }),
    TypeOrmModule.forFeature([Token]),
  ],
  providers: [{ provide: 'ITokenService', useClass: TokenService }],
  exports: [{ provide: 'ITokenService', useClass: TokenService }],
})
export class TokenServiceModule {}
