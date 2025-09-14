import React from 'react';
import AISummary from './AISummary';
import { copyToClipboard } from '../utils/helpers';

const AnalyticsCard = ({ analytics, walletAddress, blockchain, fireworksKey, onCopyNotification }) => {
  const handleCopy = () => {
    copyToClipboard(walletAddress, 'wallet', onCopyNotification);
  };

  const riskColor = analytics.riskScore > 60 ? 'text-red-400' : analytics.riskScore > 30 ? 'text-yellow-400' : 'text-green-400';
  const riskBg = analytics.riskScore > 60 ? 'bg-red-900/50 text-red-200' : analytics.riskScore > 30 ? 'bg-yellow-900/50 text-yellow-200' : 'bg-green-900/50 text-green-200';
  const riskText = analytics.riskScore > 60 ? 'High Risk' : analytics.riskScore > 30 ? 'Medium Risk' : 'Low Risk';

  return (
    <div className="glass-card p-6 md:p-8">
      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2"> Analytics</h2>
      <div className="space-y-4 text-sm">
        <div>
          <h3 className="font-semibold text-gray-400">Analyzed Address</h3>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-white break-words text-xs md:text-sm flex-1">{walletAddress}</p>
            <button 
              onClick={handleCopy} 
              className="text-gray-400 hover:text-white transition p-1 rounded hover:bg-gray-700" 
              title="Copy address"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z"></path>
                <path d="M6 3a2 2 0 00-2 2v6h6a2 2 0 002-2V5a2 2 0 00-2-2H6zM4 15a2 2 0 002 2h8a2 2 0 002-2v-6a2 2 0 00-2-2H6v6z"></path>
              </svg>
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-400">Risk Assessment</h3>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${analytics.riskScore > 60 ? 'bg-red-500' : analytics.riskScore > 30 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                style={{width: `${analytics.riskScore}%`}}
              ></div>
            </div>
            <span className={`font-bold ${riskColor}`}>
              {analytics.riskScore}
            </span>
          </div>
          <p className={`text-xs ${riskColor}`}>
            {riskText}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-400">Summary</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-1 mt-1">
            <li className="text-xs">Analyzed {analytics.incomingTxs + analytics.outgoingTxs} recent transactions on {blockchain.toUpperCase()}.</li>
            <li className="text-xs">Interacted with {analytics.exchangeNodes} exchanges and {analytics.walletNodes} other wallets.</li>
            <li className="text-xs">
              {analytics.suspiciousNodes > 0 ? 
                <span className="text-red-400">⚠️ {analytics.suspiciousNodes} suspicious interactions detected.</span> : 
                'No direct suspicious interactions found.'
              }
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-gray-400">Key Metrics</h3>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="bg-gray-900/50 p-2 rounded-md">
              <p className="text-xs text-gray-400">Total Inflow</p>
              <p className="font-bold text-sm text-green-400">{parseFloat(analytics.totalInflow).toFixed(4)} {analytics.symbol}</p>
            </div>
            <div className="bg-gray-900/50 p-2 rounded-md">
              <p className="text-xs text-gray-400">Total Outflow</p>
              <p className="font-bold text-sm text-red-400">{parseFloat(analytics.totalOutflow).toFixed(4)} {analytics.symbol}</p>
            </div>
            <div className="bg-gray-900/50 p-2 rounded-md">
              <p className="text-xs text-gray-400">Transactions</p>
              <p className="font-bold text-sm">{analytics.incomingTxs + analytics.outgoingTxs}</p>
            </div>
            <div className="bg-gray-900/50 p-2 rounded-md">
              <p className="text-xs text-gray-400">Risk Flags</p>
              <p className={`font-bold text-sm ${analytics.suspiciousNodes > 0 ? 'text-red-400' : 'text-green-400'}`}>
                {analytics.suspiciousNodes}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-400">Timeline</h3>
          <div className="bg-gray-900/50 p-3 rounded-lg">
            <p className="text-xs text-gray-400">First Activity</p>
            <p className="text-white text-sm">{analytics.firstActivity.toLocaleDateString()}</p>
            <p className="text-xs text-gray-400 mt-2">Last Activity</p>
            <p className="text-white text-sm">{analytics.lastActivity.toLocaleDateString()}</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-400">Recommendation</h3>
          <p className={`text-sm p-3 rounded-lg mt-1 ${riskBg}`}>
            {analytics.riskScore > 60 ? '🚨 High risk detected. Further investigation required.' : 
             analytics.riskScore > 30 ? '⚠️ Medium risk. Monitor for unusual patterns.' : 
             '✅ Low risk profile. Normal trading patterns detected.'}
          </p>
        </div>

        <AISummary 
          analytics={analytics}
          walletAddress={walletAddress}
          blockchain={blockchain}
          fireworksKey={fireworksKey}
        />
      </div>
    </div>
  );
};

export default AnalyticsCard;
