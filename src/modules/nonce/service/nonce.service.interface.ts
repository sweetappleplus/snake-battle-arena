import { INonceCreate, INonceValidate, INonceWithMessage } from 'lib/interfaces/models/nonce.interface';

export interface INonceService {
  create(data: INonceCreate): Promise<INonceWithMessage>;

  validate(data: INonceValidate): Promise<boolean>;
}
