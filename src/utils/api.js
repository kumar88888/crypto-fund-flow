/*import { API_CONFIG, KNOWN_EXCHANGES } from './constants';
import { isValidAddress, isSuspiciousAddress, shortenAddress } from './helpers';

export const fetchTransactions = async (address, config, apiKey, limit) => {
  const url = `${config.baseUrl}?chainid=${config.chainId}&module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=${limit}&sort=desc&apikey=${apiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== '1') {
      throw new Error(`API Error: ${data.message || 'Unknown error'}. Result: ${data.result}`);
    }
    
    return data.result || [];
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Network error. Could not connect to the API.');
    }
    throw error;
  }
};

export const processTransactions = (centralAddress, transactions, config) => {
  const nodesMap = new Map();
  const linksArray = [];
  const centralAddrLower = centralAddress.toLowerCase();
  
  nodesMap.set('central', { 
    id: 'central', 
    type: 'central', 
    label: shortenAddress(centralAddress), 
    address: centralAddrLower 
  });
  
  transactions.forEach(tx => {
    const from = tx.from.toLowerCase();
    const to = tx.to.toLowerCase();
    const value = parseFloat(tx.value) / Math.pow(10, config.decimals);
    
    if (value < 0.0001) return; // Skip negligible value transactions
    
    let sourceId, targetId, otherAddress;
    
    if (from === centralAddrLower) {
      sourceId = 'central';
      targetId = `dest_${to}`;
      otherAddress = to;
    } else if (to === centralAddrLower) {
      sourceId = `source_${from}`;
      targetId = 'central';
      otherAddress = from;
    } else {
      return; // Not involving the central address directly
    }
    
    if (otherAddress && !nodesMap.has(sourceId) && sourceId !== 'central') {
      nodesMap.set(sourceId, createNode(sourceId, otherAddress));
    }
    if (otherAddress && !nodesMap.has(targetId) && targetId !== 'central') {
      nodesMap.set(targetId, createNode(targetId, otherAddress));
    }
    
    linksArray.push({
      source: sourceId,
      target: targetId,
      amount: `${value.toFixed(4)} ${config.symbol}`,
      value: value,
    });
  });
  
  return { nodes: Array.from(nodesMap.values()), links: linksArray };
};

const createNode = (id, address) => {
  const isExchange = KNOWN_EXCHANGES[address];
  let type = 'wallet';
  let label = shortenAddress(address);
  
  if (isExchange) {
    type = 'exchange';
    label = isExchange;
  } else if (isSuspiciousAddress(address)) {
    type = 'suspicious';
    label = 'Suspicious Address';
  }
  
  return { id, type, label, address };
};

export const calculateAnalytics = (centralAddress, transactions, nodes, links, config) => {
  const analyticsData = { 
    totalInflow: 0, 
    totalOutflow: 0, 
    incomingTxs: 0, 
    outgoingTxs: 0 
  };
  
  links.forEach(link => {
    if (link.target === 'central') {
      analyticsData.totalInflow += link.value;
      analyticsData.incomingTxs++;
    } else {
      analyticsData.totalOutflow += link.value;
      analyticsData.outgoingTxs++;
    }
  });
  
  analyticsData.suspiciousNodes = nodes.filter(n => n.type === 'suspicious').length;
  analyticsData.exchangeNodes = nodes.filter(n => n.type === 'exchange').length;
  analyticsData.walletNodes = nodes.filter(n => n.type === 'wallet').length;
  
  let riskScore = analyticsData.suspiciousNodes * 40;
  riskScore += (analyticsData.totalInflow > 50 ? 15 : 0) + (analyticsData.totalOutflow > 50 ? 15 : 0);
  riskScore += (analyticsData.exchangeNodes === 0 && analyticsData.walletNodes > 5 ? 10 : 0);
  
  analyticsData.riskScore = Math.min(Math.round(riskScore), 100);
  analyticsData.symbol = config.symbol;
  analyticsData.lastActivity = new Date(Math.max(...transactions.map(tx => tx.timeStamp * 1000)));
  analyticsData.firstActivity = new Date(Math.min(...transactions.map(tx => tx.timeStamp * 1000)));
  
  return analyticsData;
};

export const analyzeWalletData = async (address, blockchain, limit, apiKey, setLoadingStatus) => {
  const config = API_CONFIG[blockchain];
  
  if (!apiKey) throw new Error('Etherscan API key is required.');
  if (!isValidAddress(address)) throw new Error('Invalid wallet address format.');
  
  setLoadingStatus(`Fetching transactions from ${blockchain.toUpperCase()}...`);
  const transactions = await fetchTransactions(address, config, apiKey, limit);
  
  if (transactions.length === 0) {
    throw new Error(`No transactions found for this address on ${blockchain.toUpperCase()}.`);
  }
  
  setLoadingStatus('Processing transaction data...');
  const { nodes, links } = processTransactions(address, transactions, config);
  
  setLoadingStatus('Calculating analytics...');
  const analytics = calculateAnalytics(address, transactions, nodes, links, config);
  
  return { nodes, links, analytics };
};

export const generateAISummary = async (analytics, walletAddress, blockchain, fireworksKey) => {
  if (!fireworksKey) {
    throw new Error("Fireworks AI API key is required. Please add it in the configuration section.");
  }

  const systemPrompt = "You are a senior blockchain intelligence analyst. Your role is to provide a clear, concise, and insightful summary. Structure your response as a markdown bulleted list. Each bullet point MUST start with a relevant emoji. Focus on key findings like risk factors, transaction patterns, and interactions with exchanges or suspicious addresses. Keep the points brief and easy to understand.";
  
  const userQuery = `
    Analyze the following transaction data for the wallet address ${walletAddress}:
    - Blockchain: ${blockchain.toUpperCase()}
    - Risk Score: ${analytics.riskScore}/100
    - Total Inflow: ${analytics.totalInflow.toFixed(4)} ${analytics.symbol} from ${analytics.incomingTxs} transactions.
    - Total Outflow: ${analytics.totalOutflow.toFixed(4)} ${analytics.symbol} in ${analytics.outgoingTxs} transactions.
    - Interactions with known exchanges: ${analytics.exchangeNodes}
    - Interactions with suspicious addresses: ${analytics.suspiciousNodes}
    - Interactions with regular wallets: ${analytics.walletNodes}
    - First transaction in this set: ${analytics.firstActivity.toLocaleDateString()}
    - Last transaction in this set: ${analytics.lastActivity.toLocaleDateString()}
    Based on this data, provide a summary explaining the key findings and the rationale behind the risk score.
  `;
  
  const apiUrl = 'https://api.fireworks.ai/inference/v1/chat/completions';
  const payload = {
    model: "accounts/fireworks/models/llama-v3p1-8b-instruct",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userQuery }
    ],
    max_tokens: 800,
    temperature: 0.7,
    top_p: 1
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${fireworksKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorBody = await response.json();
      const errorMessage = errorBody.fault?.detail?.message || errorBody.fault?.faultstring || JSON.stringify(errorBody);
      throw new Error(`Fireworks AI API Error: ${errorMessage}`);
    }
    
    const result = await response.json();
    const choice = result.choices?.[0];
    
    if (choice && choice.message?.content) {
      return choice.message.content;
    } else {
      throw new Error("Received an unexpected response format from the Fireworks AI model.");
    }
  } catch (error) {
    console.error("Fireworks AI API call failed:", error);
    throw new Error(`Failed to generate AI summary. ${error.message}`);
  }
};
*/

import { API_CONFIG, KNOWN_EXCHANGES } from './constants';
import { isValidAddress, isSuspiciousAddress, shortenAddress } from './helpers';

export const fetchTransactions = async (address, config, apiKey, limit) => {
  // Properly encode URL parameters to prevent URI malformed errors
  const encodedAddress = encodeURIComponent(address.trim());
  const encodedApiKey = encodeURIComponent(apiKey.trim());
  
  const url = `${config.baseUrl}?chainid=${config.chainId}&module=account&action=txlist&address=${encodedAddress}&startblock=0&endblock=99999999&page=1&offset=${limit}&sort=desc&apikey=${encodedApiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== '1') {
      throw new Error(`API Error: ${data.message || 'Unknown error'}. Result: ${data.result}`);
    }
    
    return data.result || [];
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Network error. Could not connect to the API.');
    }
    throw error;
  }
};

// Rest of the functions remain the same...
export const processTransactions = (centralAddress, transactions, config) => {
  const nodesMap = new Map();
  const linksArray = [];
  const centralAddrLower = centralAddress.toLowerCase();
  
  nodesMap.set('central', { 
    id: 'central', 
    type: 'central', 
    label: shortenAddress(centralAddress), 
    address: centralAddrLower 
  });
  
  transactions.forEach(tx => {
    const from = tx.from.toLowerCase();
    const to = tx.to.toLowerCase();
    const value = parseFloat(tx.value) / Math.pow(10, config.decimals);
    
    if (value < 0.0001) return; // Skip negligible value transactions
    
    let sourceId, targetId, otherAddress;
    
    if (from === centralAddrLower) {
      sourceId = 'central';
      targetId = `dest_${to}`;
      otherAddress = to;
    } else if (to === centralAddrLower) {
      sourceId = `source_${from}`;
      targetId = 'central';
      otherAddress = from;
    } else {
      return; // Not involving the central address directly
    }
    
    if (otherAddress && !nodesMap.has(sourceId) && sourceId !== 'central') {
      nodesMap.set(sourceId, createNode(sourceId, otherAddress));
    }
    if (otherAddress && !nodesMap.has(targetId) && targetId !== 'central') {
      nodesMap.set(targetId, createNode(targetId, otherAddress));
    }
    
    linksArray.push({
      source: sourceId,
      target: targetId,
      amount: `${value.toFixed(4)} ${config.symbol}`,
      value: value,
    });
  });
  
  return { nodes: Array.from(nodesMap.values()), links: linksArray };
};

const createNode = (id, address) => {
  const isExchange = KNOWN_EXCHANGES[address];
  let type = 'wallet';
  let label = shortenAddress(address);
  
  if (isExchange) {
    type = 'exchange';
    label = isExchange;
  } else if (isSuspiciousAddress(address)) {
    type = 'suspicious';
    label = 'Suspicious Address';
  }
  
  return { id, type, label, address };
};

export const calculateAnalytics = (centralAddress, transactions, nodes, links, config) => {
  const analyticsData = { 
    totalInflow: 0, 
    totalOutflow: 0, 
    incomingTxs: 0, 
    outgoingTxs: 0 
  };
  
  links.forEach(link => {
    if (link.target === 'central') {
      analyticsData.totalInflow += link.value;
      analyticsData.incomingTxs++;
    } else {
      analyticsData.totalOutflow += link.value;
      analyticsData.outgoingTxs++;
    }
  });
  
  analyticsData.suspiciousNodes = nodes.filter(n => n.type === 'suspicious').length;
  analyticsData.exchangeNodes = nodes.filter(n => n.type === 'exchange').length;
  analyticsData.walletNodes = nodes.filter(n => n.type === 'wallet').length;
  
  let riskScore = analyticsData.suspiciousNodes * 40;
  riskScore += (analyticsData.totalInflow > 50 ? 15 : 0) + (analyticsData.totalOutflow > 50 ? 15 : 0);
  riskScore += (analyticsData.exchangeNodes === 0 && analyticsData.walletNodes > 5 ? 10 : 0);
  
  analyticsData.riskScore = Math.min(Math.round(riskScore), 100);
  analyticsData.symbol = config.symbol;
  analyticsData.lastActivity = new Date(Math.max(...transactions.map(tx => tx.timeStamp * 1000)));
  analyticsData.firstActivity = new Date(Math.min(...transactions.map(tx => tx.timeStamp * 1000)));
  
  return analyticsData;
};

export const analyzeWalletData = async (address, blockchain, limit, apiKey, setLoadingStatus) => {
  const config = API_CONFIG[blockchain];
  
  if (!apiKey) throw new Error('Etherscan API key is required.');
  if (!isValidAddress(address)) throw new Error('Invalid wallet address format.');
  
  setLoadingStatus(`Fetching transactions from ${blockchain.toUpperCase()}...`);
  const transactions = await fetchTransactions(address, config, apiKey, limit);
  
  if (transactions.length === 0) {
    throw new Error(`No transactions found for this address on ${blockchain.toUpperCase()}.`);
  }
  
  setLoadingStatus('Processing transaction data...');
  const { nodes, links } = processTransactions(address, transactions, config);
  
  setLoadingStatus('Calculating analytics...');
  const analytics = calculateAnalytics(address, transactions, nodes, links, config);
  
  return { nodes, links, analytics };
};

export const generateAISummary = async (analytics, walletAddress, blockchain, fireworksKey) => {
  if (!fireworksKey) {
    throw new Error("Fireworks AI API key is required. Please add it in the configuration section.");
  }

  const systemPrompt = "You are a senior blockchain intelligence analyst. Your role is to provide a clear, concise, and insightful summary. Structure your response as a markdown bulleted list. Each bullet point MUST start with a relevant emoji. Focus on key findings like risk factors, transaction patterns, and interactions with exchanges or suspicious addresses. Keep the points brief and easy to understand.";
  
  const userQuery = `
    Analyze the following transaction data for the wallet address ${walletAddress}:
    - Blockchain: ${blockchain.toUpperCase()}
    - Risk Score: ${analytics.riskScore}/100
    - Total Inflow: ${analytics.totalInflow.toFixed(4)} ${analytics.symbol} from ${analytics.incomingTxs} transactions.
    - Total Outflow: ${analytics.totalOutflow.toFixed(4)} ${analytics.symbol} in ${analytics.outgoingTxs} transactions.
    - Interactions with known exchanges: ${analytics.exchangeNodes}
    - Interactions with suspicious addresses: ${analytics.suspiciousNodes}
    - Interactions with regular wallets: ${analytics.walletNodes}
    - First transaction in this set: ${analytics.firstActivity.toLocaleDateString()}
    - Last transaction in this set: ${analytics.lastActivity.toLocaleDateString()}
    Based on this data, provide a summary explaining the key findings and the rationale behind the risk score.
  `;
  
  const apiUrl = 'https://api.fireworks.ai/inference/v1/chat/completions';
  const payload = {
    model: "accounts/fireworks/models/llama-v3p1-8b-instruct",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userQuery }
    ],
    max_tokens: 800,
    temperature: 0.7,
    top_p: 1
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${encodeURIComponent(fireworksKey.trim())}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errorBody = await response.json();
      const errorMessage = errorBody.fault?.detail?.message || errorBody.fault?.faultstring || JSON.stringify(errorBody);
      throw new Error(`Fireworks AI API Error: ${errorMessage}`);
    }
    
    const result = await response.json();
    const choice = result.choices?.[0];
    
    if (choice && choice.message?.content) {
      return choice.message.content;
    } else {
      throw new Error("Received an unexpected response format from the Fireworks AI model.");
    }
  } catch (error) {
    console.error("Fireworks AI API call failed:", error);
    throw new Error(`Failed to generate AI summary. ${error.message}`);
  }
};
