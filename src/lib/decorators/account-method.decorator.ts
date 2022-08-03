import { Method, MethodOptions } from './method.decorator';
import { TokenEntityType } from '../enums/models/token.enums';

export const AccountMethod = (options: MethodOptions) => {
  const metadata = options.metadata || [];
  metadata.push({ key: 'role', value: TokenEntityType.ACCOUNT });

  return Method({ ...options, metadata });
};
