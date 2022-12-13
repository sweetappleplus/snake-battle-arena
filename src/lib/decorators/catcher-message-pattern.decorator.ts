import { applyDecorators, UseFilters, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { RpcValidationFilter } from '../filters/rpc-exceptions.filter';

export const CatcherMessagePattern = (pattern: string) => {
  return applyDecorators(
    UseFilters(new RpcValidationFilter()),
    UsePipes(new ValidationPipe({ transform: true })),
    MessagePattern(pattern),
  );
};
