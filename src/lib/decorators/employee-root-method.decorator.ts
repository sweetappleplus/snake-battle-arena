import { MethodOptions } from './method.decorator';
import { EmployeeRight } from '../enums/models/employee.enums';
import { EmployeeMethod } from './employee-method.decorator';

export const EmployeeRootMethod = (options: MethodOptions) => {
  const metadata = options.metadata || [];
  metadata.push({ key: 'right', value: EmployeeRight.ROOT });

  return EmployeeMethod({ ...options, metadata });
};
