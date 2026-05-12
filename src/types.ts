export type Sentiment = 'positive' | 'neutral' | 'negative' | 'volatile';
export type Emotion = 'anger' | 'trust' | 'support' | 'dissatisfaction' | 'uncertainty';

export interface Constituency {
  id: string;
  name: string;
  state: string;
  currentParty: string;
  sentiment: Sentiment;
  mood: Emotion;
  swingProbability: number;
  topIssue: string;
  population: number;
}

export interface ElectionTrend {
  party: string;
  score: number;
  momentum: 'up' | 'down' | 'stable';
  sentiment: number; // 0-100
}

export interface AIInsight {
  title: string;
  content: string;
  category: 'prediction' | 'sentiment' | 'issue';
  timestamp: string;
}
