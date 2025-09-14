import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import APIConfiguration from './components/APIConfiguration';
import InputForm from './components/InputForm';
import ErrorDisplay from './components/ErrorDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import VisualizationCard from './components/Visualizationcard';
import AnalyticsCard from './components/AnalyticsCard';
import CopyNotification from './components/CopyNotification';
import { analyzeWalletData } from './utils/api';
import Footer from './components/Footer';


function App() {
  // State management
  const [etherscanKey, setEtherscanKey] = useState('');
  const [fireworksKey, setFireworksKey] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [blockchain, setBlockchain] = useState('ethereum');
  const [transactionLimit, setTransactionLimit] = useState('10');
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');
  const [error, setError] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);
  const [showCopyNotification, setShowCopyNotification] = useState(false);
  const [notificationData, setNotificationData] = useState({ title: '', address: '' });

  // Load API keys from localStorage on mount
  useEffect(() => {
    const savedEtherscanKey = localStorage.getItem('etherscan-api-key') || '';
    const savedFireworksKey = localStorage.getItem('fireworks-api-key') || '';
    setEtherscanKey(savedEtherscanKey);
    setFireworksKey(savedFireworksKey);
  }, []);

  // Save API keys to localStorage when they change
  useEffect(() => {
    localStorage.setItem('etherscan-api-key', etherscanKey);
  }, [etherscanKey]);

  useEffect(() => {
    localStorage.setItem('fireworks-api-key', fireworksKey);
  }, [fireworksKey]);

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!walletAddress.trim()) return;
    
    setError(null);
    setShowResults(false);
    setLoading(true);
    
    try {
      const result = await analyzeWalletData(
        walletAddress,
        blockchain,
        parseInt(transactionLimit),
        etherscanKey,
        setLoadingStatus
      );
      
      setNodes(result.nodes);
      setLinks(result.links);
      setAnalytics(result.analytics);
      setShowResults(true);
    } catch (error) {
      console.error("Analysis failed:", error);
      let displayMessage = error.message;
      let displayDetails = error.details || 'Check console for more information.';
      
      if (error.message && error.message.toLowerCase().includes('invalid api key')) {
        displayMessage = 'Invalid API Key for Etherscan V2';
        displayDetails = 'The provided key is invalid. Please get a valid V2 Multichain API key from Etherscan.io to proceed.';
      }
      
      setError({ message: displayMessage, details: displayDetails });
    } finally {
      setLoading(false);
    }
  };

  const showCopyNotificationMessage = (title, address, isError = false) => {
    setNotificationData({ title, address });
    setShowCopyNotification(true);
    setTimeout(() => setShowCopyNotification(false), 3000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4" style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#0a0a0a', color: '#f0f0f0' }}>
      <div className="w-full max-w-7xl mx-auto">
        <Header />
        
        <main>
          <APIConfiguration
            etherscanKey={etherscanKey}
            setEtherscanKey={setEtherscanKey}
            fireworksKey={fireworksKey}
            setFireworksKey={setFireworksKey}
          />

          <InputForm
            walletAddress={walletAddress}
            setWalletAddress={setWalletAddress}
            blockchain={blockchain}
            setBlockchain={setBlockchain}
            transactionLimit={transactionLimit}
            setTransactionLimit={setTransactionLimit}
            onSubmit={handleSubmit}
            loading={loading}
          />

          <ErrorDisplay error={error} />

          <LoadingSpinner loading={loading} loadingStatus={loadingStatus} />

          {showResults && analytics && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <VisualizationCard
                nodes={nodes}
                links={links}
                walletAddress={walletAddress}
                onCopyNotification={showCopyNotificationMessage}
              />

              <AnalyticsCard
                analytics={analytics}
                walletAddress={walletAddress}
                blockchain={blockchain}
                fireworksKey={fireworksKey}
                onCopyNotification={showCopyNotificationMessage}
              />
            </div>
          )}
        </main>
        <Footer/>

        <CopyNotification
          show={showCopyNotification}
          notificationData={notificationData}
        />
      </div>
    </div>
  );
}

export default App;
