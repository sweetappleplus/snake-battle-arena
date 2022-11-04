import { Method, MethodOptions } from './method.decorator';
import { TokenEntityType } from '../enums/models/token.enums';

export const EmployeeMethod = (options: MethodOptions) => {
  const metadata = options.metadata || [];
  metadata.push({ key: 'role', value: TokenEntityType.EMPLOYEE });

  return Method({ ...options, metadata });
};
