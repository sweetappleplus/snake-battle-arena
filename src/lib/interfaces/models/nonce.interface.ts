import { IWalletAddressField } from '../wallet-address-field.interface';
import { ILangField } from '../lang-field.interface';
import { IEntity } from '../entity.interface';

export interface INonceBase extends IWalletAddressField, ILangField {
  value: string;
}

export interface INonce extends INonceBase, IEntity {}

export interface INonceMessage extends Pick<INonceBase, 'value'> {
  title: string;
}

export interface INonceWithMessage extends INonce {
  message: INonceMessage;
}

export interface INonceCreate extends Pick<INonceBase, 'walletAddress' | 'lang'> {}

export interface INonceValidate extends Omit<INonceBase, 'lang'> {
  signature: string;
}
