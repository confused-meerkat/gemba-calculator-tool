export const CHANNEL_OPTIONS = [
  'ERP',
  'Customer Portals',
  'Excel',
  'Email',
  'WhatsApp',
  'Calls',
  'Other',
] as const;

export type ChannelOption = (typeof CHANNEL_OPTIONS)[number];

export interface CalculatorInputs {
  // Step 1 — Order environment
  activeCustomers: number;
  ordersPerMonth: number;
  channelsUsed: number;
  channelsSelected: ChannelOption[];
  channelsOtherText: string;
  peopleInvolved: number;
  duplicateEntries: number;

  // Step 2 — Follow-up load
  statusUpdatesPerOrder: number;
  minutesPerUpdate: number;
  orderChangesPerMonth: number;
  dispatchFollowUpsPerMonth: number;
  delayedDispatchesPerMonth: number;
}

export type Classification =
  | 'Controlled'
  | 'Fragmented'
  | 'Reactive'
  | 'High-risk';

export interface Classified {
  label: Classification;
  description: string;
  rangeStart: number;
  rangeEnd: number;
}

export interface CalculatorResult {
  coordinationHours: number;
  duplicateEntryHours: number;
  followUpHours: number;
  totalHours: number;
  peopleDays: number;
  score: number;
  classification: Classified;
}

export const EMPTY_INPUTS: CalculatorInputs = {
  activeCustomers: 0,
  ordersPerMonth: 0,
  channelsUsed: 0,
  channelsSelected: [],
  channelsOtherText: '',
  peopleInvolved: 0,
  duplicateEntries: 0,
  statusUpdatesPerOrder: 0,
  minutesPerUpdate: 0,
  orderChangesPerMonth: 0,
  dispatchFollowUpsPerMonth: 0,
  delayedDispatchesPerMonth: 0,
};
