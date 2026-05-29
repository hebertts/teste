export type VisitStatus = 'conta_aberta' | 'em_analise' | 'perdido';
export type OpportunityLevel = 'alta' | 'media' | 'baixa';

export interface Visit {
  id: string;
  companyName: string;
  cnpj: string;
  responsibleName: string;
  phone: string;
  email?: string;
  segment?: string;
  estimatedRevenue?: string;
  employeeCount?: number;
  notes?: string;
  status: VisitStatus;
  opportunity: OpportunityLevel;
  createdAt: string;
  latitude?: number;
  longitude?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUri?: string;
}