export const API_CONFIG = {
  ethereum: { baseUrl: 'https://api.etherscan.io/v2/api', chainId: 1, symbol: 'ETH', decimals: 18 },
  polygon: { baseUrl: 'https://api.etherscan.io/v2/api', chainId: 137, symbol: 'MATIC', decimals: 18 },
  bsc: { baseUrl: 'https://api.etherscan.io/v2/api', chainId: 56, symbol: 'BNB', decimals: 18 },
  sepolia: { baseUrl: 'https://api.etherscan.io/v2/api', chainId: 11155111, symbol: 'ETH', decimals: 18 }
};

export const KNOWN_EXCHANGES = {
  '0x28c6c06298d514db089934071355e5743bf21d60': 'Binance Hot Wallet',
  '0x742d35cc6634c0532925a3b844bc454e4438f44e': 'Kraken',
  '0xbe0eb53f46cd790cd13851d5eff43d12404d33e8': 'Binance',
  '0xdfd5293d8e347dfe59e90efd55b2956a1343963d': 'Binance',
  '0x564286362092d8e7936f0549571a803b203aaced': 'Binance',
  '0xeb2629a2734e272bcc07bda959863f316f4bd4cf': 'Coinbase',
};
