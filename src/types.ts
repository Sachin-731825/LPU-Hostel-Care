export type ComplaintStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Assigned'
  | 'In Progress'
  | 'Blocked'
  | 'Resolved'
  | 'Reopened'
  | 'Closed';

export type ComplaintCategory =
  | 'Electrical'
  | 'Plumbing'
  | 'Carpentry'
  | 'Masonry'
  | 'Cleaning'
  | 'Appliance/WiFi';

export interface StatusHistoryItem {
  title: string;
  time: string;
  description: string;
  completed: boolean;
  current?: boolean;
}

// Backward compatibility alias for timeline items
export type TimelineStep = StatusHistoryItem;

export interface TechnicianDetails {
  name: string;
  role: string;
  phone: string;
  rating: number;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  visitWindow: string;
  caretakerNote?: string;
  fictionalNote?: string; // Kept as optional alias for compatibility
}

// Backward compatibility alias for worker profile
export type WorkerProfile = TechnicianDetails;

export interface AvailabilityWindow {
  id: string;
  label: string;
  timeRange: string;
  slotName: string;
}

export interface FeedbackData {
  isResolved: boolean;
  rating: number;
  qualityRating: number;
  punctualityRating: number;
  comment: string;
  submittedAt: string;
  unresolvedReason?: string;
}

export interface DelayNotice {
  reason: string;
  loggedBy: string;
  loggedAt: string;
  revisedEta: string;
}

export interface ComplaintResolution {
  completedAt?: string;
  repairNotes?: string;
  partsReplaced?: string;
  repairEvidenceUrl?: string;
  feedback?: FeedbackData;
}

export interface Complaint {
  id: string;
  category: ComplaintCategory;
  subCategory?: string;
  block: string;
  floor: string;
  room: string;
  preferredSlot?: string;
  description: string;
  isSafetyConcern: boolean;
  imageUrl?: string;
  createdAt: string;
  status: ComplaintStatus;
  maintenanceUnit?: string;
  assignedWorker: TechnicianDetails;
  timeline: StatusHistoryItem[];
  latestUpdate: string;
  rootCauseDiagnosis?: string;
  nextMilestoneAction?: string;
  delayNotice?: DelayNotice;
  partsReplaced?: string;
  resolution?: ComplaintResolution;
}

export interface ComplaintFormData {
  category: ComplaintCategory | '';
  subCategory: string;
  block: string;
  floor: string;
  room: string;
  preferredSlot: string;
  description: string;
  isSafetyConcern: boolean;
  imagePreviewUrl: string;
}

export type ActiveScreen =
  | 'dashboard'
  | 'report'
  | 'review'
  | 'confirmation'
  | 'tracking'
  | 'feedback'
  | 'history'
  | 'guidelines'
  | 'emergency'
  | 'help';
