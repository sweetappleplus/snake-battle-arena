import { applyDecorators, SetMetadata } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiBodyOptions,
  ApiHeaders,
  ApiParam,
  ApiParamOptions,
  ApiQuery,
  ApiQueryOptions,
  ApiResponse,
  ApiResponseOptions,
} from '@nestjs/swagger';
import { ApiResponsePaginate } from './api-response-paginate.decorator';
import { ApiHeaderOptions } from '@nestjs/swagger/dist/decorators/api-header.decorator';
import * as _ from 'lodash';

export interface MethodOptions {
  params?: ApiParamOptions;
  response?: ApiResponseOptions;
  body?: ApiBodyOptions;
  query?: ApiQueryOptions;
  headers?: ApiHeaderOptions[];
  paginate?: { new () } | { new () }[];
  metadata?: { key: string; value: any }[];
}

export const Method = ({ response, body, query, params, paginate, headers, metadata }: MethodOptions) => {
  const decorators: MethodDecorator[] = [
    ApiHeaders([...(headers ?? []), { name: 'origin', required: true }, { name: 'x-language', required: false }]),
  ];

  decorators.push(ApiBearerAuth());

  if (metadata?.length) {
    _.each(metadata, ({ key, value }) => decorators.push(SetMetadata(key, value)));
  }

  if (params) {
    decorators.push(ApiParam(params));
  }

  if (response) {
    decorators.push(ApiResponse(response));
  }

  if (body) {
    decorators.push(ApiBody(body));
  }

  if (query) {
    decorators.push(ApiQuery(query));
  }

  if (paginate) {
    decorators.push(ApiResponsePaginate(paginate));
  }

  return applyDecorators(...decorators);
};
