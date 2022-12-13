import * as _ from 'lodash';
import { plainToClass } from 'class-transformer';
import { ClassConstructor, ClassTransformOptions } from 'class-transformer/types/interfaces';
import { PaginateDto } from '../../dto/paginate.dto';
import { IPaginateOptions, IPaginateResult } from '../../interfaces/paginate.interface';

export const queryPaginateParser = function <T extends PaginateDto, E extends any>(
  query: T,
  ctx: ClassConstructor<E>,
  additionalFields?: string[],
): { model: E; paginate: IPaginateOptions } {
  const paginateFieldsNames = ['page', 'limit', 'sort', 'select', 'include'];

  if (additionalFields) {
    paginateFieldsNames.push(...additionalFields);
  }
  const model = plainToClass(ctx, _.omit(query, paginateFieldsNames)) as E;
  const paginate = plainToClass(PaginateDto, _.pick(query, paginateFieldsNames));
  return { model, paginate };
};

export const plainModelToClass = <T>(PlainClass: ClassConstructor<T>, model: any, options?: ClassTransformOptions): T =>
  plainToClass(PlainClass, model.toJSON ? model.toJSON() : model, options);

export const paginatePlainToClass = <T>(
  PlainClass: ClassConstructor<T>,
  paginate,
  options?: ClassTransformOptions,
): IPaginateResult<T> => ({
  ...paginate,
  docs: _.map(paginate.docs, (doc) => plainModelToClass(PlainClass, doc, options)),
});
