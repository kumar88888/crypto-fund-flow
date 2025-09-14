import React from 'react';

const LoadingSpinner = ({ loading, loadingStatus }) => {
  if (!loading) return null;

  return (
    <div className="my-8 flex flex-col items-center justify-center">
      <div className="loader"></div>
      <p className="text-gray-400 mt-3">Fetching real blockchain data...</p>
      <p className="text-gray-500 text-sm mt-1">{loadingStatus}</p>
    </div>
  );
};

export default LoadingSpinner;
