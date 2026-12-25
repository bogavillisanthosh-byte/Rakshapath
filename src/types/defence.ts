export type ServiceBranchId =
  | 'army'
  | 'navy'
  | 'airforce'
  | 'coastguard'
  | 'medical';

export type CareerLevel = 'officer' | 'other_ranks' | 'medical';

export type AcademicStream = 'PCM' | 'PCB' | 'Any';

export type GenderEligibility = 'Male & Female' | 'Male' | 'Female';

export type CommissionType =
  | 'Permanent Commission'
  | '4-Year Agnipath (25% Retained)'
  | 'Permanent / Short Service'
  | 'Enrolled Personnel (Permanent)';

export interface DefenceBranch {
  id: ServiceBranchId;
  name: string;
  shortName: string;
  motto: string;
  mottoMeaning: string;
  domain: string;
  headquarters: string;
  primaryAcademy: string;
  overview: string;
  imageUrl?: string;
  imageAlt: string;
  accentHex: string;
  pathwayCountLabel: string;
  roles: string[];
}

export interface DefencePathway {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  branch: ServiceBranchId;
  branchLabel: string;
  level: CareerLevel;
  levelLabel: string;
  stream: AcademicStream;
  streamLabel: string;
  minPercentage: string;
  minAge: number;
  maxAge: number;
  gender: GenderEligibility;
  requiresJee: boolean;
  requiresNeet: boolean;
  commission: CommissionType;
  conductingBody: string;
  cyclePerYear: number;
  cycleSummary: string;
  academy: string;
  trainingDuration: string;
  entryRank: string;
  paySummary: string;
  officialPortal: string;
  officialPortalUrl: string;
  summary: string;
  selectionStages: string[];
  careerProgression: string[];
  keyHighlights: string[];
  preparationFocus: string[];
  // 0-based month indices (0 = Jan, 11 = Dec) for the calendar matrix
  notificationMonths: number[];
  examMonths: number[];
}

export interface EligibilityCriteria {
  stream: 'all' | 'PCM' | 'PCB' | 'Arts/Commerce';
  age: number;
  gender: 'all' | 'Male' | 'Female';
  level: 'all' | CareerLevel;
  hasJee: 'yes' | 'no';
}

export interface SelectionStage {
  index: string;
  title: string;
  duration: string;
  appliesTo: string;
  summary: string;
  details: Array<{
    name: string;
    description: string;
  }>;
}

export interface PhysicalBenchmark {
  entry: string;
  gender: 'Male' | 'Female';
  run1600m: string;
  pushUps: string;
  sitUps: string;
  chinUpsSquats: string;
}
