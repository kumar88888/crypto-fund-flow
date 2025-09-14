import React from 'react';

const InputForm = ({ 
  walletAddress, 
  setWalletAddress, 
  blockchain, 
  setBlockchain, 
  transactionLimit, 
  setTransactionLimit, 
  onSubmit, 
  loading 
}) => {
  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto">
      <form onSubmit={onSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="wallet-address" className="block text-sm font-medium text-gray-300 mb-2">
              Wallet Address
            </label>
            <input
              type="text"
              id="wallet-address"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              placeholder="e.g., 0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"
              required
            />
          </div>

          <div>
            <label htmlFor="blockchain" className="block text-sm font-medium text-gray-300 mb-2">
              Blockchain
            </label>
            <select
              id="blockchain"
              value={blockchain}
              onChange={(e) => setBlockchain(e.target.value)}
              className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            >
              <option value="ethereum">Ethereum</option>
              <option value="polygon">Polygon</option>
              <option value="bsc">Binance Smart Chain</option>
              <option value="sepolia">Sepolia Testnet</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="transaction-limit" className="block text-sm font-medium text-gray-300 mb-2">
            Transaction Limit
          </label>
          <select
            id="transaction-limit"
            value={transactionLimit}
            onChange={(e) => setTransactionLimit(e.target.value)}
            className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          >
            <option value="10">Last 10 transactions</option>
            <option value="25">Last 25 transactions</option>
            <option value="50">Last 50 transactions</option>
            <option value="100">Last 100 transactions</option>
          </select>
        </div>

        <div className="mt-6 text-center">
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20 disabled:opacity-50"
          >
            Analyze Real Data
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
