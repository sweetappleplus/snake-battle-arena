import { registerDecorator, ValidationOptions } from 'class-validator';
import { isMobilePhone } from './helpers/validate.helper';

export const IsMobilePhone = (validateOptions?: ValidationOptions) =>
  function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      constraints: [],
      options: { ...validateOptions, message: 'Phone is not valide.' },
      validator: {
        validate(value: any) {
          return isMobilePhone(value);
        },
      },
    });
  };
