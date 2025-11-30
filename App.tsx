import React, { useState } from 'react';
import { analyzeMarket } from './services/geminiService';
import { AnalysisState, MarketRegion } from './types';
import AnalysisView from './components/AnalysisView';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [region, setRegion] = useState<MarketRegion>(MarketRegion.PL);
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    data: null,
    sources: [],
    lastUpdated: null
  });

  const handleAnalyze = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const { signals, sources } = await analyzeMarket(region);
      setState({
        isLoading: false,
        error: null,
        data: signals,
        sources: sources,
        lastUpdated: new Date()
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Wystąpił nieoczekiwany błąd podczas analizy."
      }));
    }
  };

  const handleReset = () => {
    setState({
      isLoading: false,
      error: null,
      data: null,
      sources: [],
      lastUpdated: null
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ProfitHunter AI
            </h1>
          </div>
          {state.lastUpdated && (
            <div className="hidden md:block text-xs text-slate-500">
              Zaktualizowano: {state.lastUpdated.toLocaleTimeString()}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        {!state.isLoading && !state.data && (
          <div className="max-w-2xl mx-auto mt-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              Gdzie dziś zarobisz <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">najwięcej pieniędzy?</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 max-w-lg mx-auto">
              Sztuczna inteligencja analizuje tysiące danych w czasie rzeczywistym, aby znaleźć aktywa z najwyższym potencjałem zysku (ROI), precyzyjnym celem cenowym i poziomem Stop Loss.
            </p>

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 shadow-xl mb-8 backdrop-blur-sm">
              <label className="block text-left text-sm font-medium text-slate-300 mb-2">Wybierz Rynek do Analizy</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {(Object.values(MarketRegion) as string[]).map((r) => (
                   <button
                    key={r}
                    onClick={() => setRegion(r as MarketRegion)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                      region === r 
                        ? 'border-emerald-500 bg-emerald-600/10 text-white ring-2 ring-emerald-500/20' 
                        : 'border-slate-700 bg-slate-800 hover:border-slate-600 text-slate-400 hover:text-white'
                    }`}
                   >
                     <div className="font-semibold">{r}</div>
                   </button>
                 ))}
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white rounded-xl text-lg font-bold shadow-lg shadow-emerald-500/25 transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Znajdź Okazje
            </button>
            
            {state.error && (
              <div className="mt-6 p-4 bg-red-900/20 border border-red-900/50 rounded-lg text-red-300 text-sm">
                {state.error}
              </div>
            )}
          </div>
        )}

        {state.isLoading && (
          <Loader region={region} />
        )}

        {state.data && !state.isLoading && (
          <AnalysisView 
            signals={state.data} 
            sources={state.sources}
            onRetry={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-auto py-6 text-center text-slate-600 text-sm">
        <p>ProfitHunter AI powered by Gemini 2.5.</p>
        <p className="mt-1 opacity-60">Aplikacja służy celom edukacyjnym. Pamiętaj, że inwestowanie wiąże się z ryzykiem utraty kapitału.</p>
      </footer>

    </div>
  );
};

export default App;