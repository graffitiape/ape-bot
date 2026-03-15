export interface KeyLevels {
  support: number[];
  resistance: number[];
}

export interface NewsSource {
  headline: string;
  url: string;
  source: string;
}

export interface Reasoning {
  summary: string;
  catalysts: string[];
  sentiment_score: number;
  risk_factors: string[];
}

export interface Suggestion {
  symbol: string;
  asset_type: "stock" | "forex";
  direction: "bullish" | "bearish" | "neutral";
  confidence: "high" | "medium" | "low";
  timeframe: "intraday" | "swing" | "position";
  current_price: number;
  key_levels: KeyLevels;
  reasoning: Reasoning;
  suggested_action: string;
  news_sources: NewsSource[];
}

export interface SuggestionsData {
  suggestions: Suggestion[];
  disclaimer: string;
  generated_at: string;
  market_overview: string;
}
