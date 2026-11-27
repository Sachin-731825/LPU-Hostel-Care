import React, { useState, useEffect } from 'react';
import type { ActiveScreen, Complaint, ComplaintFormData, ComplaintStatus, FeedbackData } from './types';
import { INITIAL_COMPLAINTS } from './mockData';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { DashboardScreen } from './screens/DashboardScreen';
import { ReportIssueScreen } from './screens/ReportIssueScreen';
import { ReviewSubmitScreen } from './screens/ReviewSubmitScreen';
import { ConfirmationScreen } from './screens/ConfirmationScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { FeedbackScreen } from './screens/FeedbackScreen';
import { HelpGuidelinesScreen } from './screens/HelpGuidelinesScreen';
import {
  ArrowLeft,
  PhoneCall,
  ShieldAlert,
  FileText,
  AlertTriangle,
  FolderOpen,
  RotateCcw,
  HelpCircle
} from 'lucide-react';
import { StatusBadge, SafetyBadge } from './components/StatusBadge';
import {
  getMaintenanceUnitForCategory,
  isActiveComplaintStatus,
  isResolvedOrClosedStatus
} from './complaintUtils';

const STORAGE_KEY = 'lpu_hostel_care_complaints_v2';

const INITIAL_FORM_DATA: ComplaintFormData = {
  category: '',
  subCategory: '',
  preferredSlot: '04:30 PM – 07:00 PM (Post-Lecture Window)',
  block: 'BH-3 (Boys Hostel 3)',
  floor: '4th Floor',
  room: 'Room 412',
  description: '',
  isSafetyConcern: false,
  imagePreviewUrl: '',
};

export const App: React.FC = () => {
  // Load saved complaints from localStorage or use initial mock data
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved complaints', e);
    }
    return INITIAL_COMPLAINTS;
  });

  // Current active screen (Screen 1 is the default primary dashboard)
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('dashboard');

  // Currently selected complaint for tracking or feedback
  const [selectedComplaintId, setSelectedComplaintId] = useState<string>(
    INITIAL_COMPLAINTS[0].id
  );

  // Form data for creating a new issue
  const [formData, setFormData] = useState<ComplaintFormData>(INITIAL_FORM_DATA);

  // Search query in top navigation
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Mobile drawer toggle
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  // History tab status filter
  const [historyFilter, setHistoryFilter] = useState<string>('All');

  // Persist complaints to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch (e) {
      console.error('Failed to save complaints to localStorage', e);
    }
  }, [complaints]);

  // Find the selected complaint object (guaranteed non-undefined with fallback)
  const currentComplaint =
    complaints.find((c) => c.id === selectedComplaintId) || complaints[0] || INITIAL_COMPLAINTS[0];

  // Handler: Navigate to Report screen
  const handleOpenReport = () => {
    setActiveScreen('report');
  };

  // Handler: Proceed from Step 1 to Review
  const handleProceedToReview = () => {
    setActiveScreen('review');
  };

  // Handler: Back from Review to Step 1
  const handleBackToReport = () => {
    setActiveScreen('report');
  };

  // Handler: Final Submission
  const handleSubmitComplaint = () => {
    const randomIdNumber = Math.floor(1000 + Math.random() * 9000);
    const newId = `LPU-HC-2026-${randomIdNumber}`;
    const now = new Date();
    const formattedDate = `${now.getDate()} Oct 2026, ${now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const assignedRole =
      formData.category === 'Plumbing'
        ? 'Hostel Maintenance Plumber'
        : formData.category === 'Carpentry'
        ? 'Hostel Carpentry Staff'
        : formData.category === 'Appliance/WiFi'
        ? 'Network Field Technician'
        : 'Senior Electrician';

    const assignedName =
      formData.category === 'Plumbing'
        ? 'Suresh Verma'
        : formData.category === 'Carpentry'
        ? 'Balwinder Singh'
        : formData.category === 'Appliance/WiFi'
        ? 'Vikas Deep'
        : 'Ramesh Kumar';

    const newComplaint: Complaint = {
      id: newId,
      category: formData.category || 'Electrical',
      subCategory: formData.subCategory,
      preferredSlot: formData.preferredSlot || '04:30 PM – 07:00 PM (Post-Lecture Window)',
      maintenanceUnit: getMaintenanceUnitForCategory(formData.category || 'Electrical'),
      block: formData.block,
      floor: formData.floor,
      room: formData.room,
      description: formData.description,
      isSafetyConcern: formData.isSafetyConcern,
      imageUrl: formData.imagePreviewUrl || undefined,
      createdAt: formattedDate,
      status: 'Submitted',
      latestUpdate: 'Work order logged and assigned to residential maintenance division. Supervisor review initiated.',
      rootCauseDiagnosis: formData.description,
      nextMilestoneAction: 'Ward-3 supervisor is reviewing room accessibility window and allocating on-duty technician.',
      assignedWorker: {
        name: assignedName,
        role: assignedRole,
        phone: 'Intercom Ext: 3412 (BH-3 Desk)',
        rating: 4.8,
        scheduledDate: 'Today, 30 Oct 2026',
        startTime: '04:30 PM',
        endTime: '05:30 PM',
        visitWindow: formData.preferredSlot || '04:30 PM – 07:00 PM (Post-Lecture Window)',
        caretakerNote: 'Caretaker Desk: Ground Floor B-Wing. On-call 24x7 for urgent physical assistance.',
      },
      timeline: [
        {
          title: 'Work Order Registered',
          time: formattedDate,
          description: `Ticket logged by resident Aarav Sharma (${formData.room}). SLA initiated.${
            formData.isSafetyConcern ? ' [Safety Hazard Alert]' : ''
          }`,
          completed: true,
          current: true,
        },
        {
          title: 'Supervisor Review & Triage',
          time: 'Scheduled within 30 mins',
          description: `Allocated to ${getMaintenanceUnitForCategory(formData.category || 'Electrical')}.`,
          completed: false,
        },
        {
          title: 'Stores Spares Requisition & Dispatch',
          time: 'Estimated within 1 hour',
          description: 'Technician requisitioning standard spares from Central Store.',
          completed: false,
        },
        {
          title: 'In-Room Repair Execution',
          time: 'During room window',
          description: 'Attending room for physical diagnosis and replacement.',
          completed: false,
        },
        {
          title: 'Resident Verification & Sign-off',
          time: 'Pending Completion',
          description: 'Awaiting student confirmation that fixture operates properly.',
          completed: false,
        },
      ],
    };

    setComplaints([newComplaint, ...complaints]);
    setSelectedComplaintId(newId);
    setFormData(INITIAL_FORM_DATA);
    setActiveScreen('confirmation');
  };

  // Handler: Select a complaint to view in Status Tracker
  const handleOpenTracking = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setActiveScreen('tracking');
  };

  // Handler: Open resolution and feedback
  const handleOpenFeedback = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setActiveScreen('feedback');
  };

  // Handler: Update complaint status across all 7 supported stages
  const handleUpdateComplaintStatus = (
    complaintId: string,
    nextStatus: ComplaintStatus
  ) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== complaintId) return c;
        const updatedTimeline = c.timeline.map((step) => ({ ...step, current: false }));
        let latestUpdate = c.latestUpdate;
        let delayNotice = c.delayNotice;
        let nextMilestoneAction = c.nextMilestoneAction;

        if (nextStatus === 'Submitted') {
          updatedTimeline.forEach((s, idx) => {
            s.completed = idx === 0;
            s.current = idx === 0;
          });
          latestUpdate = `Complaint registered and logged in ${c.maintenanceUnit || 'technical maintenance queue'}. SLA clock active.`;
          nextMilestoneAction = `Ward supervisor review initiated for technician allocation.`;
          delayNotice = undefined;
        } else if (nextStatus === 'Under Review') {
          if (updatedTimeline[0]) updatedTimeline[0].completed = true;
          if (updatedTimeline[1]) {
            updatedTimeline[1].completed = true;
            updatedTimeline[1].current = true;
          }
          latestUpdate = `Hostel Care Supervisor reviewing defect report and room occupancy schedule before technician allocation.`;
          nextMilestoneAction = `Supervisor is allocating technician ${c.assignedWorker.name} with standard replacement hardware.`;
          delayNotice = undefined;
        } else if (nextStatus === 'Assigned') {
          if (updatedTimeline[0]) updatedTimeline[0].completed = true;
          if (updatedTimeline[1]) updatedTimeline[1].completed = true;
          if (updatedTimeline[2]) {
            updatedTimeline[2].completed = true;
            updatedTimeline[2].current = true;
          }
          latestUpdate = `Technician ${c.assignedWorker.name} allocated from ${c.maintenanceUnit || 'maintenance division'}.`;
          nextMilestoneAction = `Technician dispatched to attend Room 412 during the designated window.`;
          delayNotice = undefined;
        } else if (nextStatus === 'In Progress') {
          updatedTimeline.forEach((s, idx) => {
            if (idx <= 3) s.completed = true;
          });
          if (updatedTimeline[3]) updatedTimeline[3].current = true;
          latestUpdate = `Technician ${c.assignedWorker.name} is on site at ${c.room} carrying out maintenance.`;
          nextMilestoneAction = `Complete component replacement and test with resident before sign-off.`;
          delayNotice = undefined;
        } else if (nextStatus === 'Blocked') {
          updatedTimeline.forEach((s, idx) => {
            if (idx <= 2) s.completed = true;
          });
          if (updatedTimeline[2]) updatedTimeline[2].current = true;
          latestUpdate = `Work temporarily blocked: Awaiting replacement parts requisition from Central Maintenance Store.`;
          nextMilestoneAction = `Work paused pending OEM parts delivery from Central Store. Revised attendance ETA logged.`;
          delayNotice = {
            reason: 'Awaiting OEM replacement parts delivery from Central Maintenance Store',
            loggedBy: 'Hostel Maintenance Supervisor',
            loggedAt: 'Today, 11:30 AM',
            revisedEta: 'Today, 04:00 PM',
          };
        } else if (nextStatus === 'Resolved') {
          updatedTimeline.forEach((step) => {
            step.completed = true;
            step.current = false;
          });
          if (updatedTimeline[updatedTimeline.length - 1]) {
            updatedTimeline[updatedTimeline.length - 1].current = true;
          }
          latestUpdate = `Repair completed by ${c.assignedWorker.name}. Handover recorded. Awaiting student verification sign-off.`;
          nextMilestoneAction = `Resident inspects and tests the repaired appliance before submitting verification sign-off.`;
          delayNotice = undefined;
        } else if (nextStatus === 'Reopened') {
          latestUpdate = `Rework requisition logged. Escalated to Senior Supervisor for priority re-inspection.`;
          nextMilestoneAction = `Senior Supervisor scheduling immediate re-inspection with upgraded replacement module.`;
          delayNotice = undefined;
        }

        return {
          ...c,
          status: nextStatus,
          timeline: updatedTimeline,
          latestUpdate,
          nextMilestoneAction,
          delayNotice,
          resolution:
            nextStatus === 'Resolved'
              ? {
                  completedAt: 'Today, 12:45 PM',
                  repairNotes:
                    'Component inspected, worn part replaced with OEM spare from store, and tested for operational reliability.',
                  partsReplaced: c.partsReplaced || 'Standard OEM replacement component',
                }
              : c.resolution,
        };
      })
    );
  };

  // Handler: Submit student feedback
  const handleSubmitFeedback = (complaintId: string, feedback: FeedbackData) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Closed',
          latestUpdate: `Work verified and signed off by resident. Rated ${feedback.rating}/5 stars.`,
          resolution: {
            ...c.resolution,
            feedback,
          },
        };
      })
    );
  };

  // Handler: Reopen complaint
  const handleReopenComplaint = (complaintId: string, reason: string) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== complaintId) return c;
        const newTimelineStep = {
          title: 'Rework Requisition Logged by Student',
          time: 'Just now',
          description: `Defect reported: "${reason}". Escalated to Senior Hostel Supervisor for priority re-inspection.`,
          completed: true,
          current: true,
        };
        return {
          ...c,
          status: 'Reopened',
          isSafetyConcern: true,
          latestUpdate: `Rework requisition: "${reason}". Priority re-inspection queued with maintenance division.`,
          nextMilestoneAction: `Senior Supervisor and senior technician attending for priority diagnostic re-inspection.`,
          timeline: [...c.timeline, newTimelineStep],
        };
      })
    );
    setActiveScreen('tracking');
  };

  const filteredHistoryComplaints = complaints.filter((c) => {
    if (historyFilter === 'All') return true;
    if (historyFilter === 'Active') return isActiveComplaintStatus(c.status);
    if (historyFilter === 'Resolved') return isResolvedOrClosedStatus(c.status);
    return c.status.toLowerCase() === historyFilter.toLowerCase();
  });

  return (
    <div className="app-container">
      {/* Dark Navy Left Sidebar */}
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        complaints={complaints}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        selectedComplaintId={selectedComplaintId}
      />

      {/* Main Wrapper */}
      <div className="main-wrapper">
        {/* White Top Navigation Bar */}
        <TopNav
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSelectComplaint={(id) => {
            setSelectedComplaintId(id);
            setActiveScreen('tracking');
          }}
        />

        {/* Content Area Rendering Screen 1 and Connected Routes */}
        <main>
          {/* SCREEN 1: Student Dashboard */}
          {activeScreen === 'dashboard' && (
            <DashboardScreen
              complaints={complaints}
              onReportIssue={handleOpenReport}
              onTrackComplaint={handleOpenTracking}
              onOpenFeedback={handleOpenFeedback}
              searchQuery={searchQuery}
            />
          )}

          {/* SCREEN 2: Report Screen */}
          {activeScreen === 'report' && (
            <ReportIssueScreen
              formData={formData}
              setFormData={setFormData}
              onNext={handleProceedToReview}
              onCancel={() => setActiveScreen('dashboard')}
            />
          )}

          {/* SCREEN 3: Review Screen */}
          {activeScreen === 'review' && (
            <ReviewSubmitScreen
              formData={formData}
              onEdit={handleBackToReport}
              onSubmit={handleSubmitComplaint}
            />
          )}

          {/* SCREEN 4: Confirmation Screen */}
          {activeScreen === 'confirmation' && (
            <ConfirmationScreen
              complaint={currentComplaint}
              onTrackComplaint={() => setActiveScreen('tracking')}
              onReturnDashboard={() => setActiveScreen('dashboard')}
            />
          )}

          {/* SCREEN 5: Status Tracker Screen */}
          {activeScreen === 'tracking' && (
            <TrackingScreen
              complaint={currentComplaint}
              onBack={() => setActiveScreen('dashboard')}
              onProceedToFeedback={handleOpenFeedback}
              onUpdateComplaintStatus={handleUpdateComplaintStatus}
              onReopenComplaint={handleReopenComplaint}
            />
          )}

          {/* SCREEN 6: Resolution & Feedback Screen */}
          {activeScreen === 'feedback' && (
            <FeedbackScreen
              complaint={currentComplaint}
              onBack={() => setActiveScreen('dashboard')}
              onSubmitFeedback={handleSubmitFeedback}
              onReopenComplaint={handleReopenComplaint}
              onReturnDashboard={() => setActiveScreen('dashboard')}
            />
          )}

          {/* Connected Route: Complaint History Archive */}
          {activeScreen === 'history' && (
            <div className="content-area">
              <div className="page-header">
                <div>
                  <h1 className="page-title">Complaint History & Archives</h1>
                  <p className="page-subtitle">
                    Complete archival record of all maintenance tickets logged for Room 412
                  </p>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveScreen('dashboard')}
                >
                  <ArrowLeft size={16} /> Back to Dashboard
                </button>
              </div>

              <div className="card">
                <div className="card-header" style={{ flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <div className="card-title">All Historical Maintenance Records ({complaints.length})</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>
                      Filter by maintenance workflow status to review progress milestones
                    </div>
                  </div>

                  {/* History Filter Pills */}
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {['All', 'Active', 'Submitted', 'Under Review', 'Assigned', 'In Progress', 'Blocked', 'Resolved', 'Reopened'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setHistoryFilter(tab)}
                        className={`btn btn-sm ${
                          historyFilter === tab ? 'btn-primary' : 'btn-secondary'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="table-container">
                  {filteredHistoryComplaints.length === 0 ? (
                    <div className="empty-state">
                      <FolderOpen size={40} className="empty-state-icon" />
                      <div className="empty-state-title">No records in this status</div>
                      <div className="empty-state-desc">
                        There are currently no maintenance complaints logged under the "{historyFilter}" filter.
                      </div>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setHistoryFilter('All')}
                      >
                        <RotateCcw size={13} />
                        <span>View All Records</span>
                      </button>
                    </div>
                  ) : (
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Reference</th>
                          <th>Fixture / System</th>
                          <th>Location</th>
                          <th>Date Logged</th>
                          <th>Status</th>
                          <th style={{ textAlign: 'right' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredHistoryComplaints.map((c) => (
                          <tr key={c.id}>
                            <td>
                              <strong style={{ color: '#1d4ed8' }}>{c.id}</strong>
                              {c.isSafetyConcern && (
                                <div style={{ marginTop: '2px' }}>
                                  <SafetyBadge />
                                </div>
                              )}
                            </td>
                            <td>
                              <div style={{ fontWeight: 600, color: '#0f172a' }}>{c.subCategory || c.category}</div>
                              <div style={{ fontSize: '11px', color: '#64748b' }}>Category: {c.category}</div>
                            </td>
                            <td>{c.room} ({c.block})</td>
                            <td>{c.createdAt}</td>
                            <td><StatusBadge status={c.status} /></td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                className="btn btn-secondary btn-sm"
                                onClick={() => {
                                  setSelectedComplaintId(c.id);
                                  setActiveScreen('tracking');
                                }}
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Connected Route: Help & Guidelines Center */}
          {activeScreen === 'help' && (
            <HelpGuidelinesScreen onNavigateScreen={setActiveScreen} />
          )}

          {/* Connected Route: SLA & Guidelines */}
          {activeScreen === 'guidelines' && (
            <div className="content-area" style={{ maxWidth: '860px', margin: '0 auto' }}>
              <div className="page-header">
                <div>
                  <h1 className="page-title">Hostel Maintenance SLA Guidelines</h1>
                  <p className="page-subtitle">
                    Official service level agreements and repair turn-around times for LPU Residences
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setActiveScreen('help')}
                  >
                    <HelpCircle size={15} /> Help & Guidelines Center
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setActiveScreen('dashboard')}
                  >
                    <ArrowLeft size={16} /> Back to Dashboard
                  </button>
                </div>
              </div>

              <div className="card" style={{ marginBottom: '20px' }}>
                <div className="card-header">
                  <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={18} color="#1d4ed8" />
                    <span>Turn-Around Time (TAT) Commitments</span>
                  </div>
                </div>
                <div className="card-body">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                    <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#b91c1c' }}>Urgent Safety / Hazard</div>
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#ef4444', margin: '6px 0' }}>&lt; 2 Hours</div>
                      <p style={{ fontSize: '11px', color: '#7f1d1d' }}>
                        Sparking switches, bare wires, major water pipe bursts, broken window shards.
                      </p>
                    </div>

                    <div style={{ padding: '16px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e40af' }}>Electrical & Plumbing</div>
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#1d4ed8', margin: '6px 0' }}>&lt; 24 Hours</div>
                      <p style={{ fontSize: '11px', color: '#1e3a8a' }}>
                        Ceiling fan, tube light, washbasin tap drip, geyser thermostat, washroom flush.
                      </p>
                    </div>

                    <div style={{ padding: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>Carpentry & Civil</div>
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#475569', margin: '6px 0' }}>&lt; 48 Hours</div>
                      <p style={{ fontSize: '11px', color: '#64748b' }}>
                        Damaged study chair, door latch, cupboard hinge, study table drawer, tile chipping.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">Student Resident Guidelines</div>
                </div>
                <div className="card-body" style={{ fontSize: '13px', lineHeight: '1.6', color: '#334155' }}>
                  <p style={{ marginBottom: '8px' }}>
                    1. <strong>Presence During Repair:</strong> Ensure either you or your designated roommate is present in the room during the technician visit window.
                  </p>
                  <p style={{ marginBottom: '8px' }}>
                    2. <strong>Verification:</strong> Test the repaired appliance or fixture in the technician's presence before closing the ticket.
                  </p>
                  <p>
                    3. <strong>Prohibited Modifications:</strong> Residents must not attempt self-repairs on hostel electrical main boards or sanitary mains.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Connected Route: Emergency Desk */}
          {activeScreen === 'emergency' && (
            <div className="content-area" style={{ maxWidth: '860px', margin: '0 auto' }}>
              <div className="page-header">
                <div>
                  <h1 className="page-title">Warden Desk & Emergency Contacts</h1>
                  <p className="page-subtitle">
                    Direct phone lines for hostel wardens, medical aid, and 24x7 control room
                  </p>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveScreen('dashboard')}
                >
                  <ArrowLeft size={16} /> Back to Dashboard
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <ShieldAlert size={24} color="#dc2626" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>BH-3 Warden Desk</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Boys Hostel 3 Admin Office</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#1d4ed8', marginBottom: '6px' }}>
                    +91 1824-500111 (Ext: 3412)
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Office: Ground Floor, B-Wing Entrance. On-duty warden available 24x7.
                  </div>
                </div>

                <div className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <PhoneCall size={24} color="#1d4ed8" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>Central Control Room</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>University Residential Security</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#1d4ed8', marginBottom: '6px' }}>
                    +91 1824-500222 (Ext: 5001)
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    For late-night facility emergencies, power grid interruptions, or security aid.
                  </div>
                </div>

                <div className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <AlertTriangle size={24} color="#16a34a" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>LPU Uni-Hospital & Ambulance</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Uni-Hospital Campus Clinic</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#16a34a', marginBottom: '6px' }}>
                    102 / +91 1824-500108
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Emergency room and 24x7 student ambulance dispatch service.
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
