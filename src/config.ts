import { config as dotConfig } from 'dotenv';
import _ from 'lodash';
import { stringToBoolean } from './lib/utils/helpers/string.helper';
import { SmartEventContractType } from './lib/enums/models/smart-event.enums';

dotConfig();

export const config = () => ({
  port: process.env.PORT || 20000,
  host: process.env.HOST || '0.0.0.0',
  postgres: {
    type: 'postgres',
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.POSTGRES_PORT || 5432,
    username: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'mypassword',
    database: process.env.POSTGRES_DB_NAME || 'snake-battle-arena',
    entities: ['dist/**/*.entity{.ts,.js}'],
    synchronize: true,
    ssl: process.env.NODE_ENV === 'production',
    native: true,
    extra:
      process.env.NODE_ENV !== 'production'
        ? {}
        : {
            ssl: { rejectUnauthorized: false },
          },
  },
  onBootstrapSwagger: stringToBoolean(process.env.ON_BOOTSTRAP_SWAGGER) || false,
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  rmq: {
    urls: [process.env.RABBIT_MQ_URL || 'amqp://localhost:5672'],
    queue: 'arena_queue',
    queueOptions: {
      durable: false,
    },
  },
  tokens: {
    secret: process.env.SECRET || '-KaPdSgVkYp3s6v9y$B&E)H@MbQeThWmZq4t7w!z%C*F-JaNdRfUjXn2r5u8x/A?',
    access: {
      expiresIn: (process.env.ACCESS_TOKEN_EXPIRES_IN_MINUTES || 30) + 'm',
    },
    refresh: {
      expiresIn: _.toNumber(process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS) || 30,
    },
  },
  nonceMessageName: process.env.METAMASK_POPUP_NAME || 'Snake battle arena auth sign',
  maxNonceCount: _.toNumber(process.env.MAX_NONCE_COUNT) || 5,
  whiteListDomain: _.split(process.env.WHITE_LIST_DOMAINS || 'localhost', ','),
  staticSalts: {
    employee: process.env.EMPLOYEE_PASSWORD_STATIC_SALT || 'gVkYp3s6v9y$B&E)H+MbQeThWmZq4t7w',
  },
  whiteListIp: [],
  chainId: _.toNumber(process.env.CHAIN_ID) || 97,
  game: {
    commissionOnWinnings: _.toNumber(process.env.COMMISSION_OM_WINNINGS) || 5,
    timeoutWaitingAutoBattle: _.toNumber(process.env.TIMEOUT_WAITINNG_AUTO_BATTLE_IN_MINUTES) || 360,
    ticketsToList: _.toNumber(process.env.TICKETS_TO_LIST) || 5,
    hashBet: {
      bnb: [0.004, 0.017, 0.033, 0.17, 0.33],
      snk: [4000, 20000, 40000, 200000, 400000],
      busd: [1, 5, 10, 50, 100],
    },
  },
  web3: {
    wallet: {
      address: process.env.WALLET_ADDRESS_ADMIN,
      privateKey: process.env.PRIVATE_KEY_ADMIN,
    },
    tokens: {
      busd: process.env.BUSD_TOKEN,
      snk: process.env.SNK_TOKEN,
    },
    url: process.env.SMART_EVENT_URL,
    urls: _.split(process.env.SMART_EVENT_URLS, ','),
    contracts: {
      [SmartEventContractType.SNAKE_BATTLE]: '0x65659cF2958b8872129450171B02af277c82f640',
      // [SmartEventContractType.ARTIFACT_SHOP]: '0xa64054fBa4DF4229e3A0DA33bda3399202648296',
      // [SmartEventContractType.SNAKE_EGGS_SHOP]: '0x46Fa562b41C4e9c941b7b6B01C627C9feB825a3B',
      // "snakeArtifactsNFT": "0x4021A841F33b037Bd25c8eDF84D668d44c7aFB2a",
      // "snakeEggsNFT": "0xac531FC69C64f7fd8E5BeA674FF8c2fd38c3734f",
      // "snakesNFT": "0x60eeA3b56dCb94b2FF00167e53C4714DbBeC7952",
      //"nftManager": "0xb57f85cab3942b673c1aca56733bd2b311bdb994",
      //"snakeP2P": "0x08b131392c9424d520862450c9a6a6F5D104247a"
    },
    ABIs: {
      [SmartEventContractType.SNAKE_BATTLE]: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amountRecipient',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'address',
              name: 'recipientCommision',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amountCommision',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'address',
              name: 'currency',
              type: 'address',
            },
          ],
          name: 'CreateOrder',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'currency',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'sender',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'DepositBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'bool',
              name: 'isExpired',
              type: 'bool',
            },
          ],
          name: 'ExpiredOrder',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'uint8',
              name: 'version',
              type: 'uint8',
            },
          ],
          name: 'Initialized',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              indexed: true,
              internalType: 'bytes32',
              name: 'previousAdminRole',
              type: 'bytes32',
            },
            {
              indexed: true,
              internalType: 'bytes32',
              name: 'newAdminRole',
              type: 'bytes32',
            },
          ],
          name: 'RoleAdminChanged',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'sender',
              type: 'address',
            },
          ],
          name: 'RoleGranted',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'sender',
              type: 'address',
            },
          ],
          name: 'RoleRevoked',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amountRecipient',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'currency',
              type: 'address',
            },
          ],
          name: 'Withdrawal',
          type: 'event',
        },
        {
          inputs: [],
          name: 'DEFAULT_ADMIN_ROLE',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'contract IERC20',
              name: 'currency',
              type: 'address',
            },
          ],
          name: 'balanceOf',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'balanceOf',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amountRecipient',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'recipientCommision',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amountCommision',
              type: 'uint256',
            },
            {
              internalType: 'contract IERC20',
              name: 'currency',
              type: 'address',
            },
          ],
          name: 'createOrder',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amountRecipient',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'recipientCommision',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amountCommision',
              type: 'uint256',
            },
          ],
          name: 'createOrder',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'contract IERC20',
              name: 'currency',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'deposit',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deposit',
          outputs: [],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
          ],
          name: 'getRoleAdmin',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
          ],
          name: 'grantRole',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
          ],
          name: 'hasRole',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_cryptoAdmin',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'isFirstOrder',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'orders',
          outputs: [
            {
              internalType: 'uint256',
              name: 'amountRecipient',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'recipientCommision',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amountCommision',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'currency',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'isExpired',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
          ],
          name: 'renounceRole',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes32',
              name: 'role',
              type: 'bytes32',
            },
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
          ],
          name: 'revokeRole',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'recipient',
              type: 'address',
            },
          ],
          name: 'setExpiredOrder',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'setExpiredOrder',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: 'interfaceId',
              type: 'bytes4',
            },
          ],
          name: 'supportsInterface',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'withdrawal',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
      ],
      artifactsShop: [
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_artifactsNFT',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_snakeToken',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_custodian',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_artifactsOwner',
              type: 'address',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'constructor',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'buyer',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactCount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'totalEquivalentPrice',
              type: 'uint256',
            },
          ],
          name: 'BuyArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'Rescue',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'RescueToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'UpdateAllowedTokens',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'artifacts',
              type: 'address',
            },
          ],
          name: 'UpdateArtifactConract',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'price',
              type: 'uint256',
            },
          ],
          name: 'UpdateArtifactPrice',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'UpdateArtifactsOwner',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'UpdateCustodian',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsPrices',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'artifactCount',
              type: 'uint256',
            },
          ],
          name: 'buyArtifact',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'getArtifactPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'getArtifactPriceConverted',
          outputs: [
            {
              internalType: 'uint256',
              name: 'equivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'contract IBEP20',
              name: '_token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescue',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address payable',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescue',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'updateAllowedTokens',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_artifactsNFT',
              type: 'address',
            },
          ],
          name: 'updateArtifactConract',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'price',
              type: 'uint256',
            },
          ],
          name: 'updateArtifactPrice',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'updateArtifactsOwner',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'updateCustodian',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenNbuExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
      ],
      snakeArtifactsNFT: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'ApprovalForAll',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256[]',
              name: 'ids',
              type: 'uint256[]',
            },
            {
              indexed: false,
              internalType: 'uint256[]',
              name: 'values',
              type: 'uint256[]',
            },
          ],
          name: 'TransferBatch',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'value',
              type: 'uint256',
            },
          ],
          name: 'TransferSingle',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'string',
              name: 'value',
              type: 'string',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'URI',
          type: 'event',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'balanceOf',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address[]',
              name: 'accounts',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'ids',
              type: 'uint256[]',
            },
          ],
          name: 'balanceOfBatch',
          outputs: [
            {
              internalType: 'uint256[]',
              name: '',
              type: 'uint256[]',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'burn',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'uint256[]',
              name: 'ids',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256[]',
              name: 'amounts',
              type: 'uint256[]',
            },
          ],
          name: 'burnBatch',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'getTokenMetadata',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
              ],
              internalType: 'struct TokenMetadata',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'implementation',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'account',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
          ],
          name: 'isApprovedForAll',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          name: 'mint',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256[]',
              name: 'ids',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256[]',
              name: 'amounts',
              type: 'uint256[]',
            },
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          name: 'mintBatch',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256[]',
              name: 'ids',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256[]',
              name: 'amounts',
              type: 'uint256[]',
            },
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          name: 'safeBatchTransferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          name: 'safeTransferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'setApprovalForAll',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
              ],
              internalType: 'struct TokenMetadata',
              name: 'metadata',
              type: 'tuple',
            },
          ],
          name: 'setTokenMetadata',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'tokenMetadata',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'uri',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
      ],
      snakeEggsNFT: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'approved',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'Approval',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'ApprovalForAll',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'Transfer',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_nftManager',
              type: 'address',
            },
          ],
          name: 'UpdateNFTManager',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_snakeEggsShop',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeEggsShop',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_stakingPool',
              type: 'address',
            },
          ],
          name: 'UpdateStakingPool',
          type: 'event',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'approve',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
          ],
          name: 'balanceOf',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getApproved',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
          ],
          name: 'isApprovedForAll',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'name',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'nftManager',
          outputs: [
            {
              internalType: 'contract INFTManager',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'ownerOf',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeBurn',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeMint',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeTransferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'setApprovalForAll',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'symbol',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'transferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'nftManager_',
              type: 'address',
            },
          ],
          name: 'updateNFTManager',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'snakeEggsShop_',
              type: 'address',
            },
          ],
          name: 'updateSnakeEggsShop',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'stakingPool_',
              type: 'address',
            },
          ],
          name: 'updateStakingPool',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'uri',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'string',
              name: 'name_',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'symbol_',
              type: 'string',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
          ],
          name: 'userTokens',
          outputs: [
            {
              internalType: 'uint256[]',
              name: '',
              type: 'uint256[]',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'index',
              type: 'uint256',
            },
          ],
          name: 'tokenOfOwnerByIndex',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'totalSupply',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'index',
              type: 'uint256',
            },
          ],
          name: 'tokenByIndex',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
      ],
      snakesNFT: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'approved',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'Approval',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'ApprovalForAll',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'Transfer',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_nftManager',
              type: 'address',
            },
          ],
          name: 'UpdateNFTManager',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_snakeEggsShop',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeEggsShop',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_stakingPool',
              type: 'address',
            },
          ],
          name: 'UpdateStakingPool',
          type: 'event',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'approve',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
          ],
          name: 'balanceOf',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getApproved',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
          ],
          name: 'isApprovedForAll',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'name',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'nftManager',
          outputs: [
            {
              internalType: 'contract INFTManager',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'ownerOf',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeBurn',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeMint',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'safeTransferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'approved',
              type: 'bool',
            },
          ],
          name: 'setApprovalForAll',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'symbol',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'transferFrom',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'nftManager_',
              type: 'address',
            },
          ],
          name: 'updateNFTManager',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'snakeEggsShop_',
              type: 'address',
            },
          ],
          name: 'updateSnakeEggsShop',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'stakingPool_',
              type: 'address',
            },
          ],
          name: 'updateStakingPool',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'uri',
          outputs: [
            {
              internalType: 'string',
              name: '',
              type: 'string',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'string',
              name: 'name_',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'symbol_',
              type: 'string',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
          ],
          name: 'userTokens',
          outputs: [
            {
              internalType: 'uint256[]',
              name: '',
              type: 'uint256[]',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'owner',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'index',
              type: 'uint256',
            },
          ],
          name: 'tokenOfOwnerByIndex',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'totalSupply',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'index',
              type: 'uint256',
            },
          ],
          name: 'tokenByIndex',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
      ],
      nftManager: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'HatchEgg',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
          constant: true,
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_target',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'hatchEgg',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'feedSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyBombArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyDiamondArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'stakeAmountBonus',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyMouseArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyMysteryBoxArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyRainbowUnicornArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'stakeAmountBonus',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyShadowSnakeArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplySnakeCharmerArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplySnakeHunterArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplySnakeTimeArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'applyingTime',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'ApplyTrophyArtifact',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_target',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'applyArtifact',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'claimReward',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeAppliedArtifacts',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'TimesMysteryBoxApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesDiamondApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesBombApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesMouseApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesShadowSnakeApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesTrophyApplied',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsRainbowUnicornApplied',
                  type: 'bool',
                },
                {
                  internalType: 'bool',
                  name: 'IsSnakeHunterApplied',
                  type: 'bool',
                },
                {
                  internalType: 'bool',
                  name: 'IsSnakeCharmerApplied',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesSnakeTimeApplied',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeAppliedArtifactsStruct.SnakeAppliedArtifacts',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'updateAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'lockPeriod',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'applyShadowSnakeBySign',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'updateAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'lockPeriod',
              type: 'uint256',
            },
          ],
          name: 'applyShadowSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'Rescue',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'RescueToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldPrice',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newPrice',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'timestamp',
              type: 'uint256',
            },
          ],
          name: 'UpdateEggPrice',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'block',
              type: 'bool',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'timestamp',
              type: 'uint256',
            },
          ],
          name: 'UpdateUserBlock',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescue',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address payable',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescueBNB',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_target',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'purchasingTime',
              type: 'uint256',
            },
          ],
          name: 'updateHatchingTime',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'reduceGameBalance',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'lockTime',
              type: 'uint256',
            },
          ],
          name: 'updateSnakeLock',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'lock',
              type: 'bool',
            },
          ],
          name: 'updateUserBlock',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'timestamp',
              type: 'uint256',
            },
          ],
          name: 'updateEggPrice',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256[]',
              name: 'types',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256[]',
              name: 'prices',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'timestamp',
              type: 'uint256',
            },
          ],
          name: 'updateEggPrices',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256[]',
              name: 'prices',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'timestamp',
              type: 'uint256',
            },
          ],
          name: 'initEggPrices',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'updateBlackMambaRequiredStakeAmount',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'allowance',
              type: 'bool',
            },
          ],
          name: 'UpdateAllowedArtifacts',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'allowance',
              type: 'bool',
            },
          ],
          name: 'UpdateAllowedTokens',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct ArtifactStruct.Artifact',
              name: 'oldProperties',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct ArtifactStruct.Artifact',
              name: 'newProperties',
              type: 'tuple',
            },
          ],
          name: 'UpdateArtifactProperties',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'UpdateBlackMambaBaseRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'treshold',
              type: 'uint256',
            },
          ],
          name: 'UpdateChangeAmountTreshold',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'UpdateCustodian',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct EggStruct.Egg',
              name: 'oldProperties',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct EggStruct.Egg',
              name: 'newProperties',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggProperties',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'halvingDate',
              type: 'uint256',
            },
          ],
          name: 'UpdateHalvingDate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'sleepingTime',
              type: 'uint256',
            },
          ],
          name: 'UpdateSleepingTime',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_snakeEggsShop',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeEggsShop',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: false,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct SnakeStruct.Snake',
              name: 'oldProperties',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              indexed: false,
              internalType: 'struct SnakeStruct.Snake',
              name: 'newProperties',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeProperties',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: '_stakingPool',
              type: 'address',
            },
          ],
          name: 'UpdateStakingPool',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'UpdateWarningLockPeriod',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_target',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'allowance',
              type: 'bool',
            },
          ],
          name: 'updateAllowedTokens',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'allowance',
              type: 'bool',
            },
          ],
          name: 'updateAllowedArtifacts',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_snakeEggsShop',
              type: 'address',
            },
          ],
          name: 'updateSnakeEggsShop',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_stakingPool',
              type: 'address',
            },
          ],
          name: 'updateStakingPool',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'updateCustodian',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'halvingDate',
              type: 'uint256',
            },
          ],
          name: 'updateHalvingDate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'sleepingTime',
              type: 'uint256',
            },
          ],
          name: 'updateSleepingTime',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: 'properties',
              type: 'tuple',
            },
          ],
          name: 'updateSnakeProperties',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: 'properties',
              type: 'tuple',
            },
          ],
          name: 'updateEggProperties',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
              ],
              internalType: 'struct ArtifactStruct.Artifact',
              name: 'properties',
              type: 'tuple',
            },
          ],
          name: 'updateArtifactProperties',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'treshold',
              type: 'uint256',
            },
          ],
          name: 'updateChangeAmountTreshold',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'updateWarningLockPeriod',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateBlackMambaBaseRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'percent',
              type: 'uint256',
            },
          ],
          name: 'updateDeathPointPercent',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'percent',
              type: 'uint256',
            },
          ],
          name: 'updateBlackMambaDeathPointPercent',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'DestroySnake',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeRate',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeRate',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
          ],
          name: 'UpdateBonusStakeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateEggStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldGameBalance',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newGameBalance',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateGameBalance',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'oldStats',
              type: 'tuple',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              indexed: true,
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: 'newStats',
              type: 'tuple',
            },
          ],
          name: 'UpdateSnakeStats',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'oldStakeAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newStakeAmount',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'updater',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeAmount',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'UpdateStakeIsDead',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'caller',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'WarningLock',
          type: 'event',
        },
        {
          inputs: [],
          name: 'APPLY_ARTIFACT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'APPLY_GAME_RESULTS_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'DOMAIN_SEPARATOR',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_GAME_BALANCE_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'UPDATE_STAKE_AMOUNT_TYPEHASH',
          outputs: [
            {
              internalType: 'bytes32',
              name: '',
              type: 'bytes32',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'allowedArtifacts',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyArtifactNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'applyGameResultsNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsApplied',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'artifactsNFT',
          outputs: [
            {
              internalType: 'contract IBEP1155',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'artifactsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'baseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaBaseRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'blackMambaDeathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'blockedUsers',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'bonusFeedRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'changeAmountTreshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'deathPointPercent',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'destroySnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'diamondMaxAppliances',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggs',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PurchasingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'eggsProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'SnakeType',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Price',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingPeriod',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'requiredStakeAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getBlackMambaRequiredStakeAmountByPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getCurrentPriceBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getEggStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getEggTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Price',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingPeriod',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStruct.Egg',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getLastPeriodNumberBySnakeType',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getPeriodTimestampBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeDeathPoint',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'period',
              type: 'uint256',
            },
          ],
          name: 'getSnakePriceBySnakeTypeAndPeriodId',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStartPrice',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakePrice',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeStats',
          outputs: [
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'HatchingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'APR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'BonusAPR',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'StakeAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'GameBalance',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeeded',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesFeededMoreThanTreshold',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PreviousFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'LastFeededTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'TimesRateUpdated',
                  type: 'uint256',
                },
                {
                  internalType: 'bool',
                  name: 'IsDead',
                  type: 'bool',
                },
                {
                  internalType: 'uint256',
                  name: 'DestroyLock',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStatsStruct.SnakeStats',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
          ],
          name: 'getSnakeTypeProperties',
          outputs: [
            {
              components: [
                {
                  internalType: 'string',
                  name: 'Name',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'Description',
                  type: 'string',
                },
                {
                  internalType: 'string',
                  name: 'URI',
                  type: 'string',
                },
                {
                  internalType: 'uint256',
                  name: 'Type',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'DeathPoint',
                  type: 'uint256',
                },
              ],
              internalType: 'struct SnakeStruct.Snake',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'halvingDate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
          ],
          name: 'isEggReadyForHatch',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isFeeded',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isSnakeReadyForDestroying',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'isStakeAmountGraterThanRequired',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'isUserBlocked',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          name: 'logicTargets',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'maxRate',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'mouseTVLBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'promocodeAPRBonus',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeDestroyLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeRequiredTVL',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'shadowSnakeTVLMultiplier',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'sleepingStartTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'sleepingTime',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakeAppliedArtifacts',
          outputs: [
            {
              internalType: 'uint256',
              name: 'TimesMysteryBoxApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesDiamondApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesBombApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesMouseApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesShadowSnakeApplied',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesTrophyApplied',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsRainbowUnicornApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeHunterApplied',
              type: 'bool',
            },
            {
              internalType: 'bool',
              name: 'IsSnakeCharmerApplied',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'TimesSnakeTimeApplied',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsShop',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakes',
          outputs: [
            {
              internalType: 'uint256',
              name: 'Id',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'HatchingTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'APR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'BonusAPR',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'StakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'GameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeeded',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesFeededMoreThanTreshold',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'PreviousFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'LastFeededTime',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'TimesRateUpdated',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'IsDead',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'DestroyLock',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakesNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'snakesProperties',
          outputs: [
            {
              internalType: 'string',
              name: 'Name',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'Description',
              type: 'string',
            },
            {
              internalType: 'string',
              name: 'URI',
              type: 'string',
            },
            {
              internalType: 'uint256',
              name: 'Type',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'DeathPoint',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'stakingPool',
          outputs: [
            {
              internalType: 'contract ILockStakingRewardsPool',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'treshold',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateGameBalanceNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'updateStakeAmountNonces',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
          ],
          name: 'wakeSnake',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'warningLockPeriod',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_target',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'stakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'applyGameResultsBySign',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'stakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gameBalance',
              type: 'uint256',
            },
          ],
          name: 'applyGameResults',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'stakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'increase',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'updateStakeAmountBySign',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'stakeAmount',
              type: 'uint256',
            },
            {
              internalType: 'bool',
              name: 'increase',
              type: 'bool',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'updateStakeAmount',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'updateGameBalanceBySign',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'gameBalance',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'artifactId',
              type: 'uint256',
            },
          ],
          name: 'updateGameBalance',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'snakeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateBonusStakeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              components: [
                {
                  internalType: 'uint256',
                  name: 'Id',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'PurchasingTime',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'SnakeType',
                  type: 'uint256',
                },
              ],
              internalType: 'struct EggStatsStruct.EggStats',
              name: 'stats',
              type: 'tuple',
            },
          ],
          name: 'updateEggStats',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
      ],
      snakeEggsShop: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'buyer',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'eggId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'purchaseAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'purchaseTime',
              type: 'uint256',
            },
          ],
          name: 'BuyEgg',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'Rescue',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'amount',
              type: 'uint256',
            },
          ],
          name: 'RescueToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'useWeightedRates',
              type: 'bool',
            },
          ],
          name: 'ToggleUseWeightedRates',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'UpdateAllowedTokens',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'UpdateCustodian',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'nftManager',
              type: 'address',
            },
          ],
          name: 'UpdateNFTManager',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'router',
              type: 'address',
            },
          ],
          name: 'UpdateRouter',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'UpdateSnakeToken',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'stakingManager',
              type: 'address',
            },
          ],
          name: 'UpdateStakingManager',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'newRate',
              type: 'uint256',
            },
          ],
          name: 'UpdateTokenWeightedExchangeRate',
          type: 'event',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedAddresses',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedTokens',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'buyEgg',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'typeId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'receiver',
              type: 'address',
            },
          ],
          name: 'buyEggFor',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'counter',
          outputs: [
            {
              internalType: 'uint256',
              name: '_value',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'custodian',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'purchaseToken',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'purchaseTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getSnakeEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'snakeEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'snakeTokenAmount',
              type: 'uint256',
            },
          ],
          name: 'getTokenEquivalentAmount',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tokenEquivalentAmount',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_snakeEggsNFT',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_nftManager',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_snakeToken',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_custodian',
              type: 'address',
            },
          ],
          name: 'initialize',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'lowerAdmin',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'nftManager',
          outputs: [
            {
              internalType: 'contract INFTManager',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'percentPrecision',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'address',
              name: '_token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescue',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address payable',
              name: '_to',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: '_amount',
              type: 'uint256',
            },
          ],
          name: 'rescueBNB',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'router',
          outputs: [
            {
              internalType: 'contract IRouter',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'setCurrentEggId',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeEggsNFT',
          outputs: [
            {
              internalType: 'contract IBEP721Enumerable',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'snakeToken',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleUseWeightedRates',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: '_value',
              type: 'bool',
            },
          ],
          name: 'updateAllowedAddresses',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'updateAllowedTokens',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'newCustodian',
              type: 'address',
            },
          ],
          name: 'updateCustodian',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_address',
              type: 'address',
            },
          ],
          name: 'updateLowerAdmin',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_nftManager',
              type: 'address',
            },
          ],
          name: 'updateNFTManager',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_router',
              type: 'address',
            },
          ],
          name: 'updateRouter',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '_snakeEggsNFT',
              type: 'address',
            },
          ],
          name: 'updateSnakeEggsNFT',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
          ],
          name: 'updateSnakeToken',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'token',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'rate',
              type: 'uint256',
            },
          ],
          name: 'updateTokenWeightedExchangeRate',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'useWeightedRates',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'version',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'weightedTokenSnakeExchangeRates',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
      ],
      snakeP2P: [
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'CancelOrWithdrawOverdueAssetTrade',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'CancelTrade',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'address[]',
              name: 'proposedAssets',
              type: 'address[]',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256[]',
              name: 'proposedIds',
              type: 'uint256[]',
            },
            {
              indexed: false,
              internalType: 'address[]',
              name: 'askedAssets',
              type: 'address[]',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256[]',
              name: 'askedIds',
              type: 'uint256[]',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'NewTradeMulti',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'proposedTokenId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'askedTokenId',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              indexed: false,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'NewTradeSingle',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'previousOwner',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'newOwner',
              type: 'address',
            },
          ],
          name: 'OwnershipTransferred',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
            {
              indexed: true,
              internalType: 'address',
              name: 'counterparty',
              type: 'address',
            },
          ],
          name: 'SupportTrade',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'address',
              name: 'nftContract',
              type: 'address',
            },
            {
              indexed: true,
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'UpdateAllowedNFT',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'UpdateIsAnyNFTAllowed',
          type: 'event',
        },
        {
          anonymous: false,
          inputs: [
            {
              indexed: true,
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'WithdrawOverdueAsset',
          type: 'event',
        },
        {
          inputs: [],
          name: 'WBNB',
          outputs: [
            {
              internalType: 'contract IWBNB',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'acceptOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          name: 'allowedNFT',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'isAnyNFTAllowed',
          outputs: [
            {
              internalType: 'bool',
              name: '',
              type: 'bool',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'newOwner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'owner',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'renounceOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'target',
          outputs: [
            {
              internalType: 'address',
              name: '',
              type: 'address',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [],
          name: 'tradeCount',
          outputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'tradesMulti',
          outputs: [
            {
              internalType: 'address',
              name: 'initiator',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'counterparty',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'status',
              type: 'uint256',
            },
            {
              internalType: 'enum AssetType',
              name: 'proposedAssetType',
              type: 'uint8',
            },
            {
              internalType: 'enum AssetType',
              name: 'askedAssetType',
              type: 'uint8',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: '',
              type: 'uint256',
            },
          ],
          name: 'tradesSingle',
          outputs: [
            {
              internalType: 'address',
              name: 'initiator',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'counterparty',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'proposedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'askedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'status',
              type: 'uint256',
            },
            {
              internalType: 'enum AssetType',
              name: 'proposedAssetType',
              type: 'uint8',
            },
            {
              internalType: 'enum AssetType',
              name: 'askedAssetType',
              type: 'uint8',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'transferOwner',
              type: 'address',
            },
          ],
          name: 'transferOwnership',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          stateMutability: 'payable',
          type: 'receive',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade20To20',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTradeBNBto20',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade20To721',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade721to20',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTradeBNBto721',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'proposedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade1155to20',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade20To1155',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTradeBNBto1155',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'proposedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade1155To721',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'askedTokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade721to1155',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address[]',
              name: 'askedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'askedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade20To721s',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address[]',
              name: 'proposedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'proposedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade721sTo20',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address[]',
              name: 'askedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'askedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTradeBNBto721s',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address[]',
              name: 'proposedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'proposedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'address[]',
              name: 'askedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'askedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
          ],
          name: 'createTrade721sTo721s',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'askedAmount',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'permitDeadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'createTrade20To20Permit',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address',
              name: 'askedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'permitDeadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'createTrade20To721Permit',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'proposedAsset',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'proposedAmount',
              type: 'uint256',
            },
            {
              internalType: 'address[]',
              name: 'askedAssets',
              type: 'address[]',
            },
            {
              internalType: 'uint256[]',
              name: 'askedTokenIds',
              type: 'uint256[]',
            },
            {
              internalType: 'uint256',
              name: 'deadline',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'permitDeadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'createTrade20To721sPermit',
          outputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'supportTradeSingle',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'supportTradeSingleBNB',
          outputs: [],
          stateMutability: 'payable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
            {
              internalType: 'uint256',
              name: 'permitDeadline',
              type: 'uint256',
            },
            {
              internalType: 'uint8',
              name: 'v',
              type: 'uint8',
            },
            {
              internalType: 'bytes32',
              name: 'r',
              type: 'bytes32',
            },
            {
              internalType: 'bytes32',
              name: 's',
              type: 'bytes32',
            },
          ],
          name: 'supportTradeSingleWithPermit',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'supportTradeMulti',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'cancelTrade',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'cancelTradeOrWithdrawOverdueAssets',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'cancelTradeMulti',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'withdrawOverdueAssetSingle',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'withdrawOverdueAssetsMulti',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'operator',
              type: 'address',
            },
            {
              internalType: 'address',
              name: 'from',
              type: 'address',
            },
            {
              internalType: 'uint256',
              name: 'tokenId',
              type: 'uint256',
            },
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          name: 'onBEP721Received',
          outputs: [
            {
              internalType: 'bytes4',
              name: '',
              type: 'bytes4',
            },
          ],
          stateMutability: 'pure',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'id',
              type: 'uint256',
            },
          ],
          name: 'getTradeMulti',
          outputs: [
            {
              components: [
                {
                  internalType: 'address',
                  name: 'initiator',
                  type: 'address',
                },
                {
                  internalType: 'address',
                  name: 'counterparty',
                  type: 'address',
                },
                {
                  internalType: 'address[]',
                  name: 'proposedAssets',
                  type: 'address[]',
                },
                {
                  internalType: 'uint256',
                  name: 'proposedAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256[]',
                  name: 'proposedTokenIds',
                  type: 'uint256[]',
                },
                {
                  internalType: 'address[]',
                  name: 'askedAssets',
                  type: 'address[]',
                },
                {
                  internalType: 'uint256[]',
                  name: 'askedTokenIds',
                  type: 'uint256[]',
                },
                {
                  internalType: 'uint256',
                  name: 'askedAmount',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'deadline',
                  type: 'uint256',
                },
                {
                  internalType: 'uint256',
                  name: 'status',
                  type: 'uint256',
                },
                {
                  internalType: 'enum AssetType',
                  name: 'proposedAssetType',
                  type: 'uint8',
                },
                {
                  internalType: 'enum AssetType',
                  name: 'askedAssetType',
                  type: 'uint8',
                },
              ],
              internalType: 'struct TradeMultiStruct.TradeMulti',
              name: '',
              type: 'tuple',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'state',
          outputs: [
            {
              internalType: 'enum TradeState',
              name: '',
              type: 'uint8',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'stateMulti',
          outputs: [
            {
              internalType: 'enum TradeState',
              name: '',
              type: 'uint8',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'user',
              type: 'address',
            },
          ],
          name: 'userTrades',
          outputs: [
            {
              internalType: 'uint256[]',
              name: '',
              type: 'uint256[]',
            },
          ],
          stateMutability: 'view',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'uint256',
              name: 'tradeId',
              type: 'uint256',
            },
          ],
          name: 'cancelTradeOrWithdrawOverdueAssetsFor',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [],
          name: 'toggleAnyNFTAllowed',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
        {
          inputs: [
            {
              internalType: 'address',
              name: 'nft',
              type: 'address',
            },
            {
              internalType: 'bool',
              name: 'isAllowed',
              type: 'bool',
            },
          ],
          name: 'updateAllowedNFT',
          outputs: [],
          stateMutability: 'nonpayable',
          type: 'function',
        },
      ],
    },
  },
});
