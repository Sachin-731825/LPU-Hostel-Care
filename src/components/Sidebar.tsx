import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  Clock,
  CheckCircle2,
  FileText,
  ShieldAlert,
  Building,
  User,
  X,
  HelpCircle
} from 'lucide-react';
import type { ActiveScreen, Complaint } from '../types';
import { isActiveComplaintStatus } from '../complaintUtils';

interface SidebarProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  complaints: Complaint[];
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  selectedComplaintId?: string | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeScreen,
  setActiveScreen,
  complaints,
  mobileOpen,
  setMobileOpen,
}) => {
  const activeCount = complaints.filter((c) => isActiveComplaintStatus(c.status)).length;

  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  const handleNav = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="brand-badge">
            <Building size={12} />
            <span>LPU Hostel Care</span>
          </div>
          {mobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                padding: '4px',
              }}
              aria-label="Close Navigation"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <div className="app-title">
          <span style={{ color: '#60a5fa' }}>Closing</span> the Loop
        </div>
        <div className="app-tagline">"Report it. Track it. Resolve it."</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Navigation</div>

        <button
          className={`nav-item ${activeScreen === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNav('dashboard')}
          id="nav-dashboard"
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>

        <button
          className={`nav-item ${activeScreen === 'report' || activeScreen === 'review' ? 'active' : ''}`}
          onClick={() => handleNav('report')}
          id="nav-report"
        >
          <PlusCircle size={18} />
          <span>Report an Issue</span>
        </button>

        <button
          className={`nav-item ${activeScreen === 'tracking' ? 'active' : ''}`}
          onClick={() => handleNav('tracking')}
          id="nav-tracking"
        >
          <Clock size={18} />
          <span>Status Tracker</span>
          {activeCount > 0 && <span className="nav-count">{activeCount}</span>}
        </button>

        <button
          className={`nav-item ${activeScreen === 'feedback' ? 'active' : ''}`}
          onClick={() => handleNav('feedback')}
          id="nav-feedback"
        >
          <CheckCircle2 size={18} />
          <span>Resolution & Feedback</span>
          {resolvedCount > 0 && (
            <span
              className="nav-count"
              style={{ background: 'rgba(16, 185, 129, 0.3)', color: '#6ee7b7' }}
            >
              {resolvedCount}
            </span>
          )}
        </button>

        <button
          className={`nav-item ${activeScreen === 'history' ? 'active' : ''}`}
          onClick={() => handleNav('history')}
          id="nav-history"
        >
          <FileText size={18} />
          <span>Complaint History</span>
          <span className="nav-count">{complaints.length}</span>
        </button>

        <div className="nav-section-label" style={{ marginTop: '16px' }}>
          Hostel Resources
        </div>

        <button
          className={`nav-item ${activeScreen === 'help' ? 'active' : ''}`}
          onClick={() => handleNav('help')}
          id="nav-help"
        >
          <HelpCircle size={18} />
          <span>Help & Guidelines</span>
        </button>

        <button
          className={`nav-item ${activeScreen === 'guidelines' ? 'active' : ''}`}
          onClick={() => handleNav('guidelines')}
          id="nav-guidelines"
        >
          <FileText size={18} />
          <span>SLA & Guidelines</span>
        </button>

        <button
          className={`nav-item ${activeScreen === 'emergency' ? 'active' : ''}`}
          onClick={() => handleNav('emergency')}
          id="nav-emergency"
        >
          <ShieldAlert size={18} />
          <span>Warden & Emergency Desk</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="student-card">
          <div className="student-avatar">
            <User size={20} />
          </div>
          <div className="student-info">
            <div className="student-name">Aarav Sharma</div>
            <div className="student-meta">Reg: 12204918 • BH-3 412</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
