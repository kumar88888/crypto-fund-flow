import React from 'react';

const APIConfiguration = ({ etherscanKey, setEtherscanKey, fireworksKey, setFireworksKey }) => {
  return (
    <div className="glass-card p-6 mb-6 max-w-2xl mx-auto">
      <h3 className="text-lg font-semibold mb-3 text-center">API Configuration</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="etherscan-key" className="block text-sm font-medium text-gray-300 mb-2">
            Etherscan V2 API Key
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Get your free V2 Multichain key from{' '}
            <a href="https://etherscan.io/apis" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
              Etherscan.io
            </a>
          </p>
          <input
            type="password"
            id="etherscan-key"
            value={etherscanKey}
            onChange={(e) => setEtherscanKey(e.target.value)}
            className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-sm"
            placeholder="Your Etherscan V2 API key (required)"
          />
        </div>

        <div>
          <label htmlFor="fireworks-key" className="block text-sm font-medium text-gray-300 mb-2">
            Fireworks AI API Key
          </label>
          <p className="text-xs text-gray-500 mb-2">
            Get your free key from{' '}
            <a href="https://fireworks.ai/" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
              Fireworks.ai
            </a>{' '}
            for the AI summary feature.
          </p>
          <input
            type="password"
            id="fireworks-key"
            value={fireworksKey}
            onChange={(e) => setFireworksKey(e.target.value)}
            className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-purple-500 focus:outline-none transition text-sm"
            placeholder="Your Fireworks AI API key (optional)"
          />
        </div>
      </div>
    </div>
  );
};

export default APIConfiguration;
