declare module 'multicoin-address-validator' {
  export function validate(address: string, ...currencies: string[]): boolean;
}
