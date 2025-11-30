import React from 'react';
import { StockSignal, GroundingSource } from '../types';
import StockCard from './StockCard';

interface AnalysisViewProps {
  signals: StockSignal[];
  sources: GroundingSource[];
  onRetry: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ signals, sources, onRetry }) => {
  return (
    <div className="max-w-5xl mx-auto w-full animate-fade-in pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Najlepsze Okazje Inwestycyjne</h2>
          <p className="text-slate-400">
            Wyselekcjonowane spółki z najwyższym potencjałem zwrotu (ROI) na podstawie analizy AI.
          </p>
        </div>
        <button 
          onClick={onRetry}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-medium flex items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Szukaj Nowych Okazji
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
        {signals.map((signal) => (
          <StockCard key={signal.ticker} data={signal} />
        ))}
      </div>

      {sources.length > 0 && (
        <div className="border-t border-slate-800 pt-8">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Źródła Analizy (Google Search)</h3>
          <div className="flex flex-wrap gap-2">
            {sources.map((source, idx) => (
              <a 
                key={idx}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 bg-blue-900/20 px-3 py-1.5 rounded-full border border-blue-900/50 hover:bg-blue-900/40 hover:text-blue-300 transition-colors truncate max-w-xs"
              >
                {source.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisView;