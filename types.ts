export enum ProjectStatus {
  PLANNING = 'Planning',
  TENDERING = 'Tendering',
  EXECUTION = 'Execution',
  CLOSEOUT = 'Closeout'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Project {
  id: string;
  name: string;
  location: string;
  budget: number;
  spent: number;
  status: ProjectStatus;
  cpi: number; // Cost Performance Index (PMI)
  spi: number; // Schedule Performance Index (PMI)
  completion: number;
}

export interface Tender {
  id: string;
  title: string;
  package: string;
  closingDate: string;
  status: 'Draft' | 'Open' | 'Evaluated' | 'Awarded';
  bidsReceived: number;
  estimatedValue: number;
}

export interface Risk {
  id: string;
  description: string;
  category: 'Safety' | 'Financial' | 'Schedule' | 'Design' | 'Environmental' | 'Execution';
  probability: number; // 1-5
  impact: number; // 1-5
  level: RiskLevel;
  mitigationStrategy: string;
}

export interface ContractClause {
  id: string;
  reference: string; // e.g., FIDIC 8.4
  title: string;
  content: string;
  riskAnalysis?: string;
}

export interface ChangeOrder {
  id: string;
  title: string;
  date: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  justification: string;
}

export interface CostItem {
  id: string;
  code: string; // SAP Code
  description: string;
  budget: number;
  actual: number;
  forecast: number;
  variance: number;
}

export interface ScheduleTask {
  id: string; // P6 Activity ID
  name: string;
  start: string;
  finish: string;
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Complete';
  float: number;
}
