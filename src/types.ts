export type DealStatus = 'published' | 'under_review' | 'in_negotiation' | 'closed';

export type DealType = 'full_sale' | 'equity_sale' | 'capital_raising';

export interface FinancialSnapshot {
  revenue: number;
  ebitda: number;
  netProfit: number;
  growthRate: number;
}

export interface Deal {
  id: string;
  title: string;
  industry: string;
  location: string;
  dealType: DealType;
  status: DealStatus;
  valuation: number;
  equityOffered?: number;
  financials: FinancialSnapshot;
  description: string;
  highlights: string[];
  investorCount: number;
  publishedAt: string;
  teaserImage?: string;
  companyName?: string; // Private by default
}

export type UserRole = 'buyer' | 'seller' | 'advisor' | 'admin';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  country: string;
  kycStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  company?: {
    name: string;
    taxCode: string;
    industry: string;
  };
}
