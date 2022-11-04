export const getTokenFromContract = (contract: string) => {
  let currency = 'bnb';

  switch (contract) {
    case '0x0000000000000000000000000000000000000000':
      return 'bnb';
    case '0xe9e7cea3dedca5984780bafc599bd69add087d56':
      return 'busd';
    case '0x53a38d12b84a7413eda4b1206a7a28b59aed9850':
      return 'snk';
  }

  return currency;
};

export const getContractByToken = (currency: string) => {
  let contract = '0x0000000000000000000000000000000000000000';

  switch (currency) {
    case 'bnb':
      return '0x0000000000000000000000000000000000000000';
    case 'busd':
      return '0xe9e7cea3dedca5984780bafc599bd69add087d56';
    case 'snk':
      return '0x53a38d12b84a7413eda4b1206a7a28b59aed9850';
  }

  return contract;
};
