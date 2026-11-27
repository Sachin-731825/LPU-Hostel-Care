import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HelpCardProps {
  title: string;
  description: string;
  badgeText?: string;
  icon: React.ReactNode;
  accentColor?: 'blue' | 'navy' | 'amber' | 'red';
  actionLabel?: string;
  onClick?: () => void;
  active?: boolean;
}

/**
 * Reusable quick-access / topic card for the Help & Guidelines center.
 */
export const HelpCard: React.FC<HelpCardProps> = ({
  title,
  description,
  badgeText,
  icon,
  accentColor = 'blue',
  actionLabel,
  onClick,
  active = false,
}) => {
  const iconColors: Record<NonNullable<HelpCardProps['accentColor']>, { bg: string; fg: string }> = {
    blue: { bg: '#eff6ff', fg: '#1d4ed8' },
    navy: { bg: '#e2e8f0', fg: '#0f172a' },
    amber: { bg: '#fffbeb', fg: '#b45309' },
    red: { bg: '#fef2f2', fg: '#dc2626' },
  };

  const palette = iconColors[accentColor];

  return (
    <button
      type="button"
      className={`help-quick-card ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="help-quick-card-top">
        <div
          className="help-quick-card-icon"
          style={{ backgroundColor: palette.bg, color: palette.fg }}
        >
          {icon}
        </div>
        {badgeText && <span className="help-quick-card-badge">{badgeText}</span>}
      </div>

      <div className="help-quick-card-title">{title}</div>
      <div className="help-quick-card-desc">{description}</div>

      {actionLabel && (
        <div className="help-quick-card-action">
          <span>{actionLabel}</span>
          <ArrowRight size={13} />
        </div>
      )}
    </button>
  );
};
