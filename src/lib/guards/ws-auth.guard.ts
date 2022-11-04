import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
// import { IAuth } from 'mineplex.lib/interfaces/auth/models/auth.interface';
// import { AuthPattern } from 'mineplex.lib/enums/auth/auth.enums';

@Injectable()
export class WsAuthGuard implements CanActivate {
  // @Inject(GUARD_SERVICE)
  // readonly client: ClientProxy;

  async canActivate(context: ExecutionContext): Promise<boolean> {
    context;
    // const socket: Socket = context.switchToWs().getClient();
    //
    // const token = socket.handshake.query.token;
    // const clientIp =
    //   ((socket.handshake.headers['x-real-ip'] || socket.handshake.headers['x-forwarded-for']) as string) ||
    //   internalIp.v4.sync();
    //
    // const userAgent = socket.handshake.headers['user-agent'] || '';
    //
    // const domain = parseUrlToDomain(socket.handshake.headers.origin || socket.handshake.headers.host);
    //
    // try {
    //   // const auth = await this.client
    //   //   .send<IAuth>(AuthPattern.VERIFY_ACCOUNT_BY_TOKEN, {
    //   //     token: token,
    //   //     ip: clientIp,
    //   //     userAgent,
    //   //     domain,
    //   //   })
    //   //   .toPromise();
    //   //
    //   // socket.account = auth.account;
    // } catch (e) {
    //   throw new UnauthorizedException();
    // }
    return true;
  }
}
