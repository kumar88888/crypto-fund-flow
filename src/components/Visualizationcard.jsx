import React, { useRef, useEffect } from 'react';
import { generateVisualization } from '../utils/helpers';

const VisualizationCard = ({ nodes, links, walletAddress, onCopyNotification }) => {
  const visualizationRef = useRef(null);

  useEffect(() => {
    if (nodes.length > 0 && links.length > 0) {
      setTimeout(() => {
        generateVisualization(
          walletAddress, 
          nodes, 
          links, 
          visualizationRef.current, 
          onCopyNotification
        );
      }, 200);
    }
  }, [nodes, links, walletAddress, onCopyNotification]);

  return (
    <div className="lg:col-span-2 glass-card p-4 md:p-6 min-h-[600px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold"> Funds Flow Graph</h2>
        <div className="text-xs text-gray-400 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 14a1 1 0 112 0 1 1 0 01-2 0zm1-10a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" />
          </svg>
          Click any wallet node to copy its address
        </div>
      </div>
      <div className="flex-grow w-full" ref={visualizationRef}></div>
    </div>
  );
};

export default VisualizationCard;
