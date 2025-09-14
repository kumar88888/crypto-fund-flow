import React from 'react';

const ErrorDisplay = ({ error }) => {
  if (!error) return null;

  return (
    <div className="mt-6 glass-card error-message p-4 max-w-2xl mx-auto">
      <h3 className="font-semibold text-red-400">Error</h3>
      <p className="mt-2">{error.message}</p>
      <div className="mt-3 text-sm text-gray-300">{error.details}</div>
    </div>
  );
};

export default ErrorDisplay;
