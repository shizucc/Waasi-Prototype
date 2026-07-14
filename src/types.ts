export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  longDescription: string;
  price?: string;
  pricePeriod?: string;
  approach?: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  category: 'web-dev' | 'social-strategy' | 'digital-ads' | 'localization';
  metric: string;
  metricLabel: string;
  image: string;
  year: string;
  region: string;
}

export interface AuditState {
  industry: string;
  currentMaturity: string;
  targetMarket: string;
  budgetRange: string;
}

export interface AuditResult {
  score: number;
  grade: string;
  summary: string;
  checklist: {
    title: string;
    description: string;
    priority: 'High' | 'Medium' | 'Low';
  }[];
  metricsLift: {
    traffic: string;
    leads: string;
    roi: string;
  };
}
