import { Constituency, ElectionTrend } from '../types';

export const mockConstituencies: Constituency[] = [
  { id: '1', name: 'Mumbai North', state: 'Maharashtra', currentParty: 'BJP', sentiment: 'positive', mood: 'trust', swingProbability: 12, topIssue: 'Infrastructure', population: 1500000 },
  { id: '2', name: 'Bangalore South', state: 'Karnataka', currentParty: 'BJP', sentiment: 'volatile', mood: 'uncertainty', swingProbability: 65, topIssue: 'Employment', population: 1200000 },
  { id: '3', name: 'Kolkata North', state: 'West Bengal', currentParty: 'AITC', sentiment: 'negative', mood: 'anger', swingProbability: 45, topIssue: 'Governance', population: 1100000 },
  { id: '4', name: 'Chennai Central', state: 'Tamil Nadu', currentParty: 'DMK', sentiment: 'positive', mood: 'support', swingProbability: 5, topIssue: 'Education', population: 1300000 },
  { id: '5', name: 'Delhi Chandni Chowk', state: 'Delhi', currentParty: 'BJP', sentiment: 'neutral', mood: 'dissatisfaction', swingProbability: 80, topIssue: 'Pollution', population: 900000 },
];

export const mockTrends: ElectionTrend[] = [
  { party: 'National Alliance', score: 42, momentum: 'up', sentiment: 68 },
  { party: 'Federal Front', score: 38, momentum: 'down', sentiment: 45 },
  { party: 'Regional Bloc', score: 12, momentum: 'stable', sentiment: 52 },
  { party: 'Others', score: 8, momentum: 'up', sentiment: 55 },
];

export const publicIssues = [
  { name: 'Unemployment', impact: 82, trend: 'rising', color: '#ff4b2b' },
  { name: 'Inflation', impact: 75, trend: 'stable', color: '#ff416c' },
  { name: 'Infrastructure', impact: 64, trend: 'rising', color: '#00f2ff' },
  { name: 'Education', impact: 58, trend: 'rising', color: '#7b2ffb' },
  { name: 'Healthcare', impact: 52, trend: 'falling', color: '#2ffb9c' },
];
