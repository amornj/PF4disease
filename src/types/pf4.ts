// Anti-PF4 Disorder types based on NEJM Review (Warkentin & Greinacher, 2026)

export type DisorderType = 'cHIT' | 'aHIT' | 'SpHIT' | 'VITT' | 'MGTS' | 'chronicAutoimmune';
export type AntibodyReactivity = 'heparin-dependent' | 'heparin-independent' | 'mixed';
export type TriggerType = 'heparin' | 'surgery' | 'infection' | 'vaccine' | 'viral' | 'idiopathic' | 'monoclonal';
export type TimeCourse = 'acute' | 'chronic';
export type AssayType = 'immunoassay' | 'activation';

export interface DisorderDefinition {
  key: DisorderType;
  label: string;
  fullLabel: string;
  shortDescription: string;
  trigger: string;
  timeCourse: TimeCourse;
  antibodyReactivity: AntibodyReactivity;
  incidence: string;
  onset: string;
  thrombosisRate: string;
  plateletCount: string;
  keyFeatures: string[];
  clinicalNotes: string[];
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export interface AssayDefinition {
  key: string;
  category: AssayType;
  name: string;
  description: string;
  detectsHIT: string;
  detectsVITT: string;
  detectsChronic: string;
  turnaround: string;
  notes: string;
}

export interface TreatmentOption {
  key: string;
  category: string;
  name: string;
  mechanism: string;
  indication: string;
  dosing: string;
  advantages: string;
  cautions: string[];
  forDisorders: DisorderType[];
}

export interface TriggerDefinition {
  key: TriggerType;
  label: string;
  description: string;
  examples: string[];
  associatedDisorders: DisorderType[];
}

export interface PathogenesisStep {
  step: number;
  title: string;
  description: string;
  detail: string;
}