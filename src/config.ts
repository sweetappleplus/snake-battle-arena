import { config as dotConfig } from 'dotenv';
import _ from 'lodash';
import { stringToBoolean } from './lib/utils/helpers/string.helper';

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
    contract: {
      address: process.env.SMART_ADDRES_SNAKE_BATTLE,
      abi: [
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
    },
  },
});
