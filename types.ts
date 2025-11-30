export interface StockSignal {
  rank: number;
  ticker: string;
  companyName: string;
  sector: string;
  currentPrice: string;
  targetPrice: string;
  stopLoss: string;
  potentialReturn: string;
  signalStrength: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell' | 'Strong Sell';
  score: number; // 0 to 100
  rationale: string;
  sources: string[];
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  data: StockSignal[] | null;
  sources: GroundingSource[];
  lastUpdated: Date | null;
}

export enum MarketRegion {
  US = "USA (S&P 500, NASDAQ)",
  PL = "Polska (GPW)",
  GLOBAL = "Świat",
  CRYPTO = "Kryptowaluty"
}