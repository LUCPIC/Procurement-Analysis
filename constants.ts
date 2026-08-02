import { Project, ProjectStatus, Tender, Risk, RiskLevel, ChangeOrder, ContractClause, CostItem, ScheduleTask } from './types';
import { LayoutDashboard, FileText, AlertTriangle, Hammer, HardHat, FileSignature, BarChart3, Settings, Database, TrendingUp } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', id: 'dashboard', icon: LayoutDashboard },
  { label: 'Data Integration Hub', id: 'datahub', icon: Database },
  { label: 'Performance Analytics', id: 'performance', icon: TrendingUp },
  { label: 'Procurement', id: 'procurement', icon: FileSignature },
  { label: 'Risk Management', id: 'risk', icon: AlertTriangle },
  { label: 'Contracts & Claims', id: 'contracts', icon: FileText },
  { label: 'BIM & Site', id: 'bim', icon: HardHat },
  { label: 'Cost & Schedule', id: 'cost', icon: BarChart3 },
  { label: 'Settings', id: 'settings', icon: Settings },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'P-101',
    name: 'Skyline Plaza Tower A',
    location: 'London, UK',
    budget: 45000000,
    spent: 12500000,
    status: ProjectStatus.EXECUTION,
    cpi: 0.95, // Slightly over budget
    spi: 1.02, // Ahead of schedule
    completion: 28
  },
  {
    id: 'P-102',
    name: 'Northwood Infrastructure',
    location: 'Manchester, UK',
    budget: 12000000,
    spent: 500000,
    status: ProjectStatus.TENDERING,
    cpi: 1.0,
    spi: 1.0,
    completion: 4
  }
];

export const MOCK_TENDERS: Tender[] = [
  {
    id: 'T-2024-001',
    title: 'MEP Package - Tower A',
    package: 'Mechanical, Electrical, Plumbing',
    closingDate: '2024-11-15',
    status: 'Open',
    bidsReceived: 3,
    estimatedValue: 8500000
  },
  {
    id: 'T-2024-002',
    title: 'Façade Cladding System',
    package: 'Envelope',
    closingDate: '2024-10-30',
    status: 'Evaluated',
    bidsReceived: 5,
    estimatedValue: 4200000
  }
];

export const MOCK_RISKS: Risk[] = [
  {
    id: 'R-01',
    description: 'Ground condition variability exceeding geotechnical report baseline',
    category: 'Design',
    probability: 3,
    impact: 5,
    level: RiskLevel.HIGH,
    mitigationStrategy: 'Provisional sum allocation and additional boreholes.'
  },
  {
    id: 'R-02',
    description: 'Steel supply chain delay due to import tariffs',
    category: 'Schedule',
    probability: 4,
    impact: 4,
    level: RiskLevel.HIGH,
    mitigationStrategy: 'Early procurement of steel sections; explore local suppliers.'
  },
  {
    id: 'R-03',
    description: 'Change in safety regulations (Work at Height)',
    category: 'Safety',
    probability: 2,
    impact: 3,
    level: RiskLevel.MEDIUM,
    mitigationStrategy: 'Regular training updates and safety audit.'
  }
];

export const MOCK_CLAUSES: ContractClause[] = [
  {
    id: 'C-8.4',
    reference: 'FIDIC Red Book 8.4',
    title: 'Extension of Time for Completion',
    content: 'The Contractor shall be entitled subject to Sub-Clause 20.1 [Contractor’s Claims] to an extension of the Time for Completion if and to the extent that completion for the purposes of Sub-Clause 10.1 [Taking Over of the Works and Sections] is or will be delayed by any of the following causes...'
  },
  {
    id: 'C-13.3',
    reference: 'FIDIC Red Book 13.3',
    title: 'Variation Procedure',
    content: 'If the Engineer requests a proposal, prior to instructing a Variation, the Contractor shall respond in writing as soon as practicable, either by giving reasons why he cannot comply (if this is the case) or by submitting...'
  }
];

export const MOCK_CHANGE_ORDERS: ChangeOrder[] = [
  {
    id: 'CO-001',
    title: 'Additional Foundation Reinforcement',
    date: '2024-05-12',
    amount: 45000,
    status: 'Approved',
    justification: 'Unexpected soil density variations requiring additional rebar per structural engineer.'
  },
  {
    id: 'CO-002',
    title: 'Lobby Interior Finish Upgrade',
    date: '2024-08-20',
    amount: 120000,
    status: 'Pending',
    justification: 'Client request to change specification from Ceramic to Marble.'
  }
];

export const MOCK_COST_ITEMS: CostItem[] = [
  { id: '1', code: '10.20.1', description: 'Concrete Works - Substructure', budget: 1500000, actual: 1450000, forecast: 1500000, variance: 0 },
  { id: '2', code: '10.20.2', description: 'Structural Steel - Podium', budget: 3200000, actual: 500000, forecast: 3350000, variance: -150000 },
  { id: '3', code: '20.10.1', description: 'MEP First Fix', budget: 800000, actual: 0, forecast: 800000, variance: 0 },
];

export const MOCK_SCHEDULE_TASKS: ScheduleTask[] = [
  { id: 'A1000', name: 'Site Mobilization', start: '2024-01-10', finish: '2024-02-01', progress: 100, status: 'Complete', float: 0 },
  { id: 'A1010', name: 'Excavation & Piling', start: '2024-02-02', finish: '2024-04-15', progress: 85, status: 'In Progress', float: -5 },
  { id: 'A1020', name: 'Foundation Slab Pour', start: '2024-04-16', finish: '2024-05-10', progress: 0, status: 'Not Started', float: 0 },
];