import { Request as ExpressRequest } from 'express';

declare module 'express' {
  import { IAccount } from 'lib/interfaces/models/account.interface';

  interface Request extends ExpressRequest {
    account?: IAccount;
    clientIp: string;
    userAgent: string;
    language: string;
    domain: string;
  }
}
