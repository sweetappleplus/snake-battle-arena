import { isMobilePhone as baseIsMobilePhone } from 'class-validator';

export function isMobilePhone(value: string) {
  if (baseIsMobilePhone(value)) {
    return true;
  }

  const isNumber = /\+?\d{9,18}/;

  if (isNumber.test(value)) {
    return true;
  }

  return false;
}
