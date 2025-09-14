import React, { useState } from 'react';
import { generateAISummary } from '../utils/api';

const AISummary = ({ analytics, walletAddress, blockchain, fireworksKey }) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState('');
  const [showAiSummary, setShowAiSummary] = useState(false);

  const handleGenerateAISummary = async () => {
    setAiLoading(true);
    setShowAiSummary(false);
    
    try {
      const summary = await generateAISummary(analytics, walletAddress, blockchain, fireworksKey);
      const points = summary
        .split('\n')
        .map(p => p.replace(/^(\*|-)\s*/, '').trim())
        .filter(p => p.length > 0);

      const htmlSummary = points.map(point => `<li>${point}</li>`).join('');
      setAiSummary(htmlSummary);
      setShowAiSummary(true);
    } catch (error) {
      setAiSummary(`Error: ${error.message}`);
      setShowAiSummary(true);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <button
        onClick={handleGenerateAISummary}
        disabled={aiLoading}
        className="w-full flex items-center justify-center gap-2 bg-purple-600/50 text-white font-semibold px-4 py-2 rounded-lg hover:bg-purple-600/70 transition-colors border border-purple-500 disabled:opacity-50"
      >
        {aiLoading ? (
          <>
            <div className="ai-loader"></div>
            Generating...
          </>
        ) : (
          <>✨ {aiSummary ? 'Regenerate' : 'Generate'} AI Summary</>
        )}
      </button>
      
      {showAiSummary && (
        <div className="mt-3 bg-gray-900/50 p-3 rounded-lg">
          <h3 className="font-semibold text-purple-300">AI-Powered Analysis</h3>
          <div 
            className={`text-xs text-gray-300 mt-2 ${aiSummary.includes('Error:') ? 'text-red-400' : ''}`}
            dangerouslySetInnerHTML={{ 
              __html: aiSummary.includes('Error:') ? aiSummary : `<ul class="list-none space-y-1.5">${aiSummary}</ul>` 
            }}
          />
          <p className="text-right text-xs text-gray-500 mt-2 italic">sentientfoundation/dobby-unhinged-llama-3-3-70b-new</p>
        </div>
      )}
    </div>
  );
};

export default AISummary;
