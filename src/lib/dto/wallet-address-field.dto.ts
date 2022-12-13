import { IsEthereumAddress, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IWalletAddressField } from '../interfaces/wallet-address-field.interface';

export class WalletAddressFieldDto implements IWalletAddressField {
  @IsNotEmpty()
  @ApiProperty()
  @IsString()
  @IsEthereumAddress()
  walletAddress: string;
}
