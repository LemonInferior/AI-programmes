import React from 'react';
import { StockSignal } from '../types';

interface StockCardProps {
  data: StockSignal;
}

const StockCard: React.FC<StockCardProps> = ({ data }) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10';
    if (score >= 80) return 'text-green-400 border-green-500/50 bg-green-500/10';
    if (score >= 70) return 'text-lime-400 border-lime-500/50 bg-lime-500/10';
    return 'text-yellow-400 border-yellow-500/50 bg-yellow-500/10';
  };

  const scoreClass = getScoreColor(data.score);

  return (
    <div className="relative group bg-slate-800 rounded-xl p-0 border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 shadow-lg hover:shadow-emerald-500/10 overflow-hidden">
      {/* Rank Badge */}
      <div className="absolute top-0 left-0 bg-slate-700/80 backdrop-blur text-white px-3 py-1 rounded-br-lg z-10 font-mono text-xs border-r border-b border-slate-600">
        RANK #{data.rank}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-5 mt-2">
          <div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-white tracking-tight">{data.ticker}</h3>
              <span className="text-sm text-slate-400 font-medium">{data.companyName}</span>
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{data.sector}</p>
          </div>
          
          <div className={`flex flex-col items-end px-3 py-1 rounded-lg border ${scoreClass}`}>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">AI Score</span>
            <span className="text-2xl font-bold">{data.score}/100</span>
          </div>
        </div>

        {/* Trade Setup Grid */}
        <div className="grid grid-cols-3 gap-2 mb-5 bg-slate-900/50 rounded-lg p-3 border border-slate-700/30">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase mb-1">Cena Obecna</span>
            <span className="text-white font-mono font-semibold">{data.currentPrice}</span>
          </div>
          <div className="flex flex-col border-l border-slate-700/50 pl-3">
            <span className="text-[10px] text-emerald-400/80 uppercase mb-1">Target (Cel)</span>
            <span className="text-emerald-400 font-mono font-bold">{data.targetPrice}</span>
          </div>
          <div className="flex flex-col border-l border-slate-700/50 pl-3">
             <span className="text-[10px] text-red-400/80 uppercase mb-1">Stop Loss</span>
             <span className="text-red-300 font-mono text-sm">{data.stopLoss}</span>
          </div>
        </div>

        {/* Potential Return Highlight */}
        <div className="flex items-center gap-3 mb-5">
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Potencjał Zysku:</div>
            <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                {data.potentialReturn}
            </div>
        </div>

        <div className="bg-slate-900/30 rounded-lg p-3 border-t border-slate-700/30">
          <h4 className="text-xs text-slate-400 uppercase mb-1 font-semibold">Dlaczego warto kupić?</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {data.rationale}
          </p>
        </div>
      </div>
      
      {/* Bottom accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-slate-700 via-blue-500 to-emerald-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
};

export default StockCard;