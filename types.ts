export enum Classification {
  TRUE = 'TRUE',
  FALSE = 'FALSE',
  PARTIALLY_TRUE = 'PARTIALLY_TRUE',
  UNVERIFIABLE = 'UNVERIFIABLE'
}

export interface AnalysisResult {
  classification: Classification;
  confidenceScore: number;
  explanation: string;
  verifiableSources: string[];
  reasoning: string[];
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  text: string;
  timestamp: number;
}

export enum View {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD'
}
