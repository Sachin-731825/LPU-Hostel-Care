import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Search,
  Bell,
  X,
  ArrowRight,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import type { ActiveScreen } from '../types';

interface TopNavProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectComplaint?: (complaintId: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeScreen,
  setActiveScreen,
  mobileOpen,
  setMobileOpen,
  searchQuery,
  setSearchQuery,
  onSelectComplaint,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close notifications popover on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications]);

  const screenNames: Record<ActiveScreen, string> = {
    dashboard: 'Student Dashboard',
    report: 'Report a Maintenance Issue',
    review: 'Review & Submit Work Order',
    confirmation: 'Submission Confirmation',
    tracking: 'Maintenance Status Tracker',
    feedback: 'Resolution & Verification Sign-off',
    history: 'Complaint History & Archives',
    guidelines: 'Hostel Maintenance SLA Guidelines',
    emergency: 'Warden Desk & Emergency Contacts',
    help: 'Help & Guidelines',
  };

  const notifications = [
    {
      id: 'LPU-HC-2026-4891',
      title: 'Technician on Site',
      desc: 'Ramesh Kumar (Electrician) is attending Room 412 for ceiling fan capacitor replacement.',
      time: '15m ago',
      type: 'info',
    },
    {
      id: 'LPU-HC-2026-4819',
      title: 'Washroom Tap Repaired',
      desc: 'Common Washroom B-wing angle valve repair completed. Awaiting resident sign-off.',
      time: '1h ago',
      type: 'success',
    },
    {
      id: 'LPU-HC-2026-4680',
      title: 'Priority Re-inspection Queued',
      desc: 'Room 412 sparking socket ticket escalated to Senior Supervisor.',
      time: '2h ago',
      type: 'warning',
    },
  ];

  return (
    <header className="top-nav">
      <div className="nav-left-group">
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={22} />
        </button>

        <div className="breadcrumbs">
          <span
            className="breadcrumb-link"
            onClick={() => setActiveScreen('dashboard')}
            title="Return to Student Dashboard"
          >
            Hostel Care
          </span>
          <span>/</span>
          <span className="breadcrumb-active">{screenNames[activeScreen]}</span>
        </div>
      </div>

      <div className="search-box">
        <Search size={16} color="#64748b" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by ticket ID, room, or issue..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (activeScreen !== 'dashboard') {
              setActiveScreen('dashboard');
            }
          }}
          id="global-search-input"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="nav-right-group">
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            className="nav-icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Maintenance Notifications"
            id="notifications-button"
          >
            <Bell size={18} />
            <span className="notification-dot" />
          </button>

          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '46px',
                right: '0',
                width: '320px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                padding: '16px',
                zIndex: 60,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '13px', color: '#0f172a' }}>
                  Maintenance Activity Alerts
                </span>
                <span style={{ fontSize: '11px', color: '#1d4ed8', fontWeight: 600 }}>
                  3 Recent
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      if (onSelectComplaint) {
                        onSelectComplaint(n.id);
                      }
                      setShowNotifications(false);
                    }}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '6px',
                      background: '#f8fafc',
                      border: '1px solid #f1f5f9',
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'background 0.12s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#eff6ff')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = '#f8fafc')}
                    title="Click to view work order tracker"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{n.title}</div>
                      <span style={{ fontSize: '10px', color: '#94a3b8' }}>{n.time}</span>
                    </div>
                    <div style={{ color: '#475569', fontSize: '11px', lineHeight: '1.4' }}>{n.desc}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: '#1d4ed8', fontWeight: 600, marginTop: '4px' }}>
                      <span>View Ticket {n.id}</span>
                      <ArrowRight size={10} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          className="nav-icon-btn"
          onClick={() => setActiveScreen('help')}
          title="Help & Guidelines"
          aria-label="Open Help & Guidelines"
          id="nav-top-help-btn"
          style={
            activeScreen === 'help'
              ? {
                  backgroundColor: '#eff6ff',
                  borderColor: '#bfdbfe',
                  color: '#1d4ed8',
                }
              : undefined
          }
        >
          <HelpCircle size={18} />
        </button>

        {/* Clean Emergency Desk Navigation instead of disruptive alert() */}
        <div
          className="help-badge"
          style={{ cursor: 'pointer' }}
          onClick={() => setActiveScreen('emergency')}
          title="Open Warden Desk & 24x7 Emergency Helpdesk Contacts"
          id="nav-helpdesk-btn"
        >
          <ShieldAlert size={14} color="#dc2626" />
          <span>Warden & Emergency Desk</span>
        </div>
      </div>
    </header>
  );
};
