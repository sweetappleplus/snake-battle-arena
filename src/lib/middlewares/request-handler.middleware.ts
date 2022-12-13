import * as _ from 'lodash';
import internalIp from 'internal-ip';
import { ForbiddenException, Inject, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { parseUrlToDomain } from '../utils/helpers/string.helper';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RequestHandler implements NestMiddleware {
  @Inject() private configService: ConfigService;

  use(req: Request, res: Response, next: NextFunction) {
    this.config(req);
    next();
  }

  protected config(req: Request) {
    req.clientIp = ((req.headers['x-real-ip'] || req.headers['x-forwarded-for']) as string) || internalIp.v4.sync();
    req.userAgent = req.headers['user-agent'] || '';

    req.domain = parseUrlToDomain(req.headers['origin'] || req.hostname);

    const verifyDomain = _.some(
      this.configService.get<string[]>('whiteListDomain'),
      (domain) => domain && new RegExp(domain).test(req.domain),
    );

    if (!verifyDomain) {
      throw new ForbiddenException('Blocked request origin');
    }

    if (_.includes(['ru', 'en', 'es', 'de', 'pt'], req.headers['x-language'])) {
      req.language = req.headers['x-language'].toString();
    } else {
      req.language = 'en';
    }
  }
}
