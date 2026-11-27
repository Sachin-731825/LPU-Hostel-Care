import React from 'react';
import {
  AlertTriangle,
  Zap,
  Droplets,
  Hammer,
  Building2,
  Sparkles,
  Wifi,
  Wrench
} from 'lucide-react';
import type { ComplaintCategory, ComplaintStatus } from '../types';

interface StatusBadgeProps {
  status: ComplaintStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const getBadgeConfig = () => {
    switch (status) {
      case 'Submitted':
        return { label: 'Submitted', badgeClass: 'badge badge-submitted' };
      case 'Under Review':
        return { label: 'Under Review', badgeClass: 'badge badge-underreview' };
      case 'Assigned':
        return { label: 'Assigned', badgeClass: 'badge badge-assigned' };
      case 'In Progress':
        return { label: 'In Progress', badgeClass: 'badge badge-inprogress' };
      case 'Blocked':
        return { label: 'Blocked / Delayed', badgeClass: 'badge badge-blocked' };
      case 'Resolved':
        return { label: 'Repair Complete', badgeClass: 'badge badge-resolved' };
      case 'Reopened':
        return { label: 'Reopened', badgeClass: 'badge badge-reopened' };
      case 'Closed':
        return { label: 'Verified & Closed', badgeClass: 'badge badge-closed' };
      default:
        return { label: status, badgeClass: 'badge' };
    }
  };

  const { label, badgeClass } = getBadgeConfig();

  return (
    <span className={`${badgeClass} ${className}`.trim()}>
      {label}
    </span>
  );
};

export const SafetyBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <span className={`badge badge-safety ${className}`.trim()} title="Safety Priority - 2-hour emergency turn-around">
      <AlertTriangle size={12} />
      <span>Safety Priority</span>
    </span>
  );
};

interface CategoryIconProps {
  category: ComplaintCategory | string;
  size?: number;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ category, size = 16, className = '' }) => {
  switch (category) {
    case 'Electrical':
      return <Zap size={size} color="#1d4ed8" className={className} />;
    case 'Plumbing':
      return <Droplets size={size} color="#0284c7" className={className} />;
    case 'Carpentry':
      return <Hammer size={size} color="#b45309" className={className} />;
    case 'Masonry':
      return <Building2 size={size} color="#475569" className={className} />;
    case 'Cleaning':
      return <Sparkles size={size} color="#059669" className={className} />;
    case 'Appliance/WiFi':
      return <Wifi size={size} color="#7c3aed" className={className} />;
    default:
      return <Wrench size={size} color="#2563eb" className={className} />;
  }
};
