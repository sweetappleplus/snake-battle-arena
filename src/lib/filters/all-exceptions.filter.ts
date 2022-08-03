import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import * as _ from 'lodash';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();

    let response = {
      statusCode: exception.statusCode || 500,
      message: exception.message || 'Internal server error',
    };

    if (_.isObject(exception.error)) {
      response = _.extend(response, exception.error);
    }

    if (_.isObject(exception.response)) {
      response = _.extend(response, exception.response);
    }

    if (exception.getResponse) {
      response = exception.getResponse();
    }

    res.status(response.statusCode).json(response);
  }
}
