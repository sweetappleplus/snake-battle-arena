import { applyDecorators, UseFilters, UsePipes, ValidationPipe } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { RpcValidationFilter } from '../filters/rpc-exceptions.filter';
import { OnEvent } from '@nestjs/event-emitter';

export const CatcherEventPattern = (pattern: string) => {
  return applyDecorators(
    UseFilters(new RpcValidationFilter()),
    UsePipes(new ValidationPipe({ transform: true })),
    OnEvent(pattern),
  );
};

export const CatcherExternalEventPattern = (pattern: string) => {
  return applyDecorators(
    UseFilters(new RpcValidationFilter()),
    UsePipes(new ValidationPipe({ transform: true })),
    EventPattern(pattern),
  );
};
