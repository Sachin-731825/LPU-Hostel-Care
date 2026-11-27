import type { ComplaintStatus } from './types';

/**
 * Shared Complaint Status Helper Utilities
 */
export const isActiveComplaintStatus = (status: ComplaintStatus): boolean => {
  return status !== 'Resolved' && status !== 'Closed';
};

export const isResolvedOrClosedStatus = (status: ComplaintStatus): boolean => {
  return status === 'Resolved' || status === 'Closed';
};

export const getNextComplaintStatus = (current: ComplaintStatus): ComplaintStatus => {
  switch (current) {
    case 'Submitted':
      return 'Under Review';
    case 'Under Review':
      return 'Assigned';
    case 'Assigned':
      return 'In Progress';
    case 'In Progress':
      return 'Blocked';
    case 'Blocked':
    case 'Reopened':
      return 'Resolved';
    case 'Resolved':
      return 'Closed';
    default:
      return current;
  }
};

export const getStatusStepLabel = (status: ComplaintStatus): string => {
  switch (status) {
    case 'Submitted':
      return 'Review';
    case 'Under Review':
      return 'Assign';
    case 'Assigned':
      return 'Start Repair';
    case 'In Progress':
      return 'Parts Delay';
    case 'Blocked':
    case 'Reopened':
      return 'Resolve';
    default:
      return 'Next';
  }
};

export const getMaintenanceUnitForCategory = (category: string): string => {
  switch (category) {
    case 'Electrical':
      return 'Ward-3 Central Electrical Division';
    case 'Plumbing':
      return 'Hostel Sanitary & Plumbing Cell';
    case 'Carpentry':
      return 'Hostel Furniture & Carpentry Section';
    case 'Appliance/WiFi':
      return 'Campus IT Network Operations Center';
    default:
      return 'Allied Facilities & Cleaning Division';
  }
};
