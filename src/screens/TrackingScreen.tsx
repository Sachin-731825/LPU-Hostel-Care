import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  Phone,
  User,
  Star,
  Calendar,
  AlertTriangle,
  Play,
  ShieldCheck,
  RotateCcw,
  PackageCheck,
  Send
} from 'lucide-react';
import type { Complaint, ComplaintStatus } from '../types';
import { StatusBadge, SafetyBadge } from '../components/StatusBadge';
import { getNextComplaintStatus, getStatusStepLabel } from '../complaintUtils';

interface TrackingScreenProps {
  complaint: Complaint;
  onBack: () => void;
  onProceedToFeedback: (complaintId: string) => void;
  onUpdateComplaintStatus: (complaintId: string, nextStatus: ComplaintStatus) => void;
  onReopenComplaint?: (complaintId: string, reason: string) => void;
}

export const TrackingScreen: React.FC<TrackingScreenProps> = ({
  complaint,
  onBack,
  onProceedToFeedback,
  onUpdateComplaintStatus,
  onReopenComplaint,
}) => {
  const [showCallModal, setShowCallModal] = useState(false);
  const [showReopenModal, setShowReopenModal] = useState(false);
  const [reopenReason, setReopenReason] = useState('');
  const [reopenError, setReopenError] = useState('');
  const [deskAlertSent, setDeskAlertSent] = useState(false);

  const advanceNextStatus = () => {
    const nextStatus = getNextComplaintStatus(complaint.status);
    if (nextStatus !== complaint.status) {
      onUpdateComplaintStatus(complaint.id, nextStatus);
    }
  };

  const handleConfirmReopen = () => {
    if (!reopenReason.trim()) {
      setReopenError('Please explain what issue persists (e.g., "Tap is still leaking at the base" or "Fan speed does not change on regulator") so the supervisor can reassign the correct replacement parts.');
      return;
    }
    if (onReopenComplaint) {
      onReopenComplaint(complaint.id, reopenReason.trim());
    }
    setShowReopenModal(false);
    setReopenReason('');
    setReopenError('');
  };

  return (
    <div className="content-area">
      {/* Header Bar */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack} id="tracking-back-btn">
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 className="page-title" style={{ fontSize: '20px' }}>
                Work Order #{complaint.id}
              </h1>
              <StatusBadge status={complaint.status} />
              {complaint.isSafetyConcern && <SafetyBadge />}
            </div>
            <div className="page-subtitle">
              {complaint.subCategory || complaint.category} • {complaint.block}, {complaint.floor}, {complaint.room}
            </div>
          </div>
        </div>

        {/* Prototype Workflow Simulation Controls */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#f8fafc', padding: '4px 8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Simulate Stage:</span>
            <select
              className="form-select"
              style={{ height: '28px', padding: '0 6px', fontSize: '11px', width: 'auto', fontWeight: 600, border: 'none', background: 'transparent' }}
              value={complaint.status}
              onChange={(e) => onUpdateComplaintStatus(complaint.id, e.target.value as ComplaintStatus)}
              id="status-sim-select"
              title="Select any status to test prototype behavior"
            >
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Blocked">Blocked</option>
              <option value="Resolved">Resolved</option>
              <option value="Reopened">Reopened</option>
            </select>
          </div>

          {complaint.status !== 'Resolved' && (
            <button
              className="btn btn-primary btn-sm"
              onClick={advanceNextStatus}
              title="Advance to next logical maintenance stage"
              id="simulate-advance-btn"
            >
              <Play size={14} />
              <span>Step Next ({getStatusStepLabel(complaint.status)})</span>
            </button>
          )}

          {complaint.status === 'Resolved' && (
            <div style={{ display: 'flex', gap: '8px' }}>
              {onReopenComplaint && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setShowReopenModal(true)}
                  id="reopen-quick-btn"
                >
                  <RotateCcw size={14} />
                  <span>Report Incomplete</span>
                </button>
              )}
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onProceedToFeedback(complaint.id)}
                style={{ background: '#10b981', borderColor: '#10b981' }}
                id="proceed-feedback-btn"
              >
                <CheckCircle2 size={14} />
                <span>Verify & Sign-off</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Operational Delay Notice (If applicable) */}
      {complaint.delayNotice && complaint.status !== 'Resolved' && (
        <div
          style={{
            padding: '14px 18px',
            borderRadius: '8px',
            background: '#fffbeb',
            border: '1px solid #fde68a',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <AlertTriangle size={18} color="#b45309" style={{ marginTop: '2px', flexShrink: 0 }} />
          <div style={{ flex: 1, fontSize: '13px' }}>
            <div style={{ fontWeight: 700, color: '#92400e' }}>
              Operational Notice: {complaint.delayNotice.reason}
            </div>
            <div style={{ color: '#78350f', marginTop: '2px', lineHeight: '1.4' }}>
              Logged by {complaint.delayNotice.loggedBy} at {complaint.delayNotice.loggedAt}. Revised attendance ETA: <strong>{complaint.delayNotice.revisedEta}</strong>.
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Responsive 2-Column Layout */}
      <div className="tracking-grid">
        {/* Left Column: 4-Pillars Summary & Status Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Latest Update Banner (Natural Interface Language) */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: '8px',
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <Clock size={20} color="#2563eb" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#1e40af', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Operational Milestone Update
              </div>
              <div style={{ fontSize: '13px', color: '#1e293b', marginTop: '3px', lineHeight: '1.5', fontWeight: 500 }}>
                {complaint.latestUpdate}
              </div>
            </div>
          </div>

          {/* 4-Pillar Transparent Tracking Cards */}
          <div className="card">
            <div className="card-header">
              <div className="card-title" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="#1d4ed8" />
                <span>Tracking Clarity Overview</span>
              </div>
            </div>
            <div className="card-body">
              <div className="tracking-pillars-box">
                {/* 1. What Happened */}
                <div className="tracking-pillar-card">
                  <div className="tracking-pillar-label">
                    <span>1. What Happened</span>
                  </div>
                  <div className="tracking-pillar-value">
                    {complaint.rootCauseDiagnosis || complaint.description}
                  </div>
                </div>

                {/* 2. Who is Responsible */}
                <div className="tracking-pillar-card">
                  <div className="tracking-pillar-label">
                    <span>2. Who is Responsible</span>
                  </div>
                  <div className="tracking-pillar-value">
                    {complaint.maintenanceUnit} • Technician {complaint.assignedWorker.name}
                  </div>
                </div>

                {/* 3. What Happens Next */}
                <div className="tracking-pillar-card">
                  <div className="tracking-pillar-label">
                    <span>3. What Happens Next</span>
                  </div>
                  <div className="tracking-pillar-value">
                    {complaint.nextMilestoneAction || 'Technician arriving during designated window for in-room repair and resident sign-off.'}
                  </div>
                </div>

                {/* 4. When Worker is Scheduled */}
                <div className="tracking-pillar-card">
                  <div className="tracking-pillar-label">
                    <span>4. When Scheduled to Attend</span>
                  </div>
                  <div className="tracking-pillar-value" style={{ color: '#1d4ed8' }}>
                    {complaint.assignedWorker.scheduledDate} • {complaint.assignedWorker.visitWindow}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '11px', color: '#64748b', background: '#f8fafc', padding: '8px 12px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                <strong>Student Presence Note:</strong> Please ensure either you or your designated roommate is present in Room 412 during the visit window to test the fixture and sign off.
              </div>
            </div>
          </div>

          {/* Status Timeline Card */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Maintenance Stage Progress</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  Sequential resolution milestones from ticket logging to student verification
                </div>
              </div>
            </div>

            <div className="card-body">
              <div className="timeline">
                {complaint.timeline.map((step, idx) => {
                  const isCurrent =
                    step.current ||
                    (complaint.status === 'Resolved' && idx === complaint.timeline.length - 1);
                  return (
                    <div
                      key={idx}
                      className={`timeline-item ${step.completed ? 'completed' : ''} ${
                        isCurrent ? 'current' : ''
                      }`}
                    >
                      <div className="timeline-dot">
                        {step.completed ? '✓' : idx + 1}
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title">
                          <span>{step.title}</span>
                          <span className="timeline-time">{step.time}</span>
                        </div>
                        <div className="timeline-desc">{step.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Original Resident Issue Summary Card */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Complaint & Location Details</div>
            </div>
            <div className="card-body">
              <div className="summary-grid-2col" style={{ fontSize: '13px', marginBottom: '16px' }}>
                <div>
                  <span style={{ color: '#64748b' }}>Fixture / System: </span>
                  <strong>{complaint.subCategory || complaint.category}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Reported On: </span>
                  <strong>{complaint.createdAt}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Hostel Location: </span>
                  <strong>{complaint.block}, {complaint.floor}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Room: </span>
                  <strong>{complaint.room}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Student Access Window: </span>
                  <strong>{complaint.preferredSlot || '04:30 PM – 07:00 PM (Post-Lecture Window)'}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Responsible Cell: </span>
                  <strong style={{ color: '#1d4ed8' }}>
                    {complaint.maintenanceUnit || 'Ward-3 Central Electrical Division'}
                  </strong>
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '11px',
                    color: '#64748b',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                  }}
                >
                  Student Symptom Description
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#1e293b',
                    background: '#f8fafc',
                    padding: '12px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    lineHeight: '1.5',
                  }}
                >
                  {complaint.description}
                </div>
              </div>

              {complaint.partsReplaced && (
                <div style={{ marginTop: '16px' }}>
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#64748b',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <PackageCheck size={14} color="#16a34a" /> Spares Dispatched & Replaced
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      padding: '10px 12px',
                      color: '#334155',
                    }}
                  >
                    {complaint.partsReplaced}
                  </div>
                </div>
              )}

              {complaint.imageUrl && (
                <div style={{ marginTop: '16px' }}>
                  <div
                    style={{
                      fontSize: '11px',
                      color: '#64748b',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    Attached Photo Evidence
                  </div>
                  <img
                    src={complaint.imageUrl}
                    alt="Complaint evidence"
                    style={{
                      maxHeight: '160px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Assigned Technician & Scheduled Window */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Scheduled Visit Window Card (Prominent & Clear) */}
          <div className="card" style={{ borderTop: '3px solid #1d4ed8' }}>
            <div className="card-header">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={16} color="#1d4ed8" />
                <span>Scheduled Visit Window</span>
              </div>
            </div>

            <div className="card-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #f1f5f9',
                    paddingBottom: '8px',
                  }}
                >
                  <span style={{ color: '#64748b' }}>Date of Visit:</span>
                  <strong style={{ color: '#0f172a' }}>{complaint.assignedWorker.scheduledDate}</strong>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #f1f5f9',
                    paddingBottom: '8px',
                  }}
                >
                  <span style={{ color: '#64748b' }}>Technician Slot:</span>
                  <strong style={{ color: '#0f172a' }}>
                    {complaint.assignedWorker.startTime} – {complaint.assignedWorker.endTime}
                  </strong>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #f1f5f9',
                    paddingBottom: '8px',
                  }}
                >
                  <span style={{ color: '#64748b' }}>Attendance Window:</span>
                  <strong style={{ color: '#1d4ed8' }}>{complaint.assignedWorker.visitWindow}</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Student Availability:</span>
                  <strong style={{ color: '#475569' }}>
                    {complaint.preferredSlot || '04:30 PM – 07:00 PM'}
                  </strong>
                </div>
              </div>

              <div
                style={{
                  marginTop: '16px',
                  padding: '10px 12px',
                  background: '#f0fdf4',
                  borderRadius: '6px',
                  border: '1px solid #bbf7d0',
                  fontSize: '12px',
                  color: '#166534',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <ShieldCheck size={16} />
                <span>Resident physical sign-off taken upon on-site completion.</span>
              </div>
            </div>
          </div>

          {/* Assigned Technician Profile Card */}
          <div className="card">
            <div className="card-header">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={16} color="#1d4ed8" />
                <span>Assigned Technician</span>
              </div>
            </div>

            <div className="card-body">
              <div className="worker-card" style={{ marginBottom: '14px' }}>
                <div className="worker-avatar">
                  {complaint.assignedWorker.name.charAt(0)}
                </div>
                <div className="worker-details">
                  <div className="worker-name">{complaint.assignedWorker.name}</div>
                  <div className="worker-role">{complaint.assignedWorker.role}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#0f172a' }}>
                      {complaint.assignedWorker.rating} / 5.0
                    </span>
                    <span style={{ fontSize: '11px', color: '#64748b' }}>(Hostel Care Score)</span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  background: '#f8fafc',
                  borderRadius: '6px',
                  fontSize: '11px',
                  color: '#475569',
                  lineHeight: '1.4',
                  border: '1px solid #e2e8f0',
                  marginBottom: '14px',
                }}
              >
                <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                  Responsible Maintenance Division:
                </div>
                <div>{complaint.maintenanceUnit || 'Ward-3 Central Electrical Division'}</div>
                <div style={{ color: '#64748b', marginTop: '4px' }}>
                  Caretaker Desk: Ground Floor B-Wing (Intercom Ext: 3412).
                </div>
              </div>

              {/* Technician Contact Action */}
              <button
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  setDeskAlertSent(false);
                  setShowCallModal(true);
                }}
                id="worker-contact-btn"
              >
                <Phone size={14} color="#1d4ed8" />
                <span>Hostel Caretaker Helpdesk ({complaint.assignedWorker.phone})</span>
              </button>
            </div>
          </div>

          {/* Quick Resolution & Verification CTA if Resolved */}
          {complaint.status === 'Resolved' && (
            <div
              style={{
                padding: '18px',
                borderRadius: '8px',
                background: '#ecfdf5',
                border: '1px solid #a7f3d0',
                textAlign: 'center',
              }}
            >
              <CheckCircle2 size={32} color="#10b981" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#065f46' }}>
                Technician Marked Work Complete
              </div>
              <p style={{ fontSize: '12px', color: '#047857', marginTop: '4px', marginBottom: '14px', lineHeight: '1.4' }}>
                Please test your appliance/fixture in Room 412 and submit your verification sign-off.
              </p>
              <button
                className="btn btn-primary"
                style={{ width: '100%', background: '#10b981', borderColor: '#10b981' }}
                onClick={() => onProceedToFeedback(complaint.id)}
                id="resolved-signoff-btn"
              >
                Verify & Sign-off Ticket
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Realistic Caretaker / Technician Assistance Modal */}
      {showCallModal && (
        <CaretakerContactModal
          complaint={complaint}
          deskAlertSent={deskAlertSent}
          onSendAlert={() => setDeskAlertSent(true)}
          onClose={() => setShowCallModal(false)}
        />
      )}

      {/* Actionable Reopen Ticket Modal */}
      {showReopenModal && (
        <ReopenTicketModal
          complaintId={complaint.id}
          reopenReason={reopenReason}
          reopenError={reopenError}
          onChangeReason={(val) => {
            setReopenReason(val);
            if (reopenError) setReopenError('');
          }}
          onSubmit={handleConfirmReopen}
          onClose={() => setShowReopenModal(false)}
        />
      )}
    </div>
  );
};

interface CaretakerContactModalProps {
  complaint: Complaint;
  deskAlertSent: boolean;
  onSendAlert: () => void;
  onClose: () => void;
}

const CaretakerContactModal: React.FC<CaretakerContactModalProps> = ({
  complaint,
  deskAlertSent,
  onSendAlert,
  onClose,
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '6px',
              background: '#eff6ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1d4ed8',
            }}
          >
            <Phone size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px' }}>Hostel Caretaker & Maintenance Desk</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>BH-3 Residential Maintenance Assistance</div>
          </div>
        </div>

        <div
          style={{
            padding: '14px',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            marginBottom: '16px',
            fontSize: '13px',
          }}
        >
          <div style={{ marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Assigned Technician: </span>
            <strong>{complaint.assignedWorker.name} ({complaint.assignedWorker.role})</strong>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Caretaker Office: </span>
            <strong>Ground Floor, B-Wing Lobby (BH-3)</strong>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Hostel Intercom: </span>
            <strong style={{ color: '#1d4ed8' }}>Ext 3412</strong>
          </div>
          <div style={{ marginBottom: '8px' }}>
            <span style={{ color: '#64748b' }}>Duty Supervisor: </span>
            <strong>Ward-3 Central Electrical & Plumbing Office (Ext 3410)</strong>
          </div>

          <div
            style={{
              padding: '8px 10px',
              background: '#eff6ff',
              borderRadius: '4px',
              fontSize: '11px',
              color: '#1e40af',
              marginTop: '10px',
              lineHeight: '1.4',
            }}
          >
            For immediate urgent attendance or class-schedule adjustments, contact the Caretaker Desk directly via hostel intercom or visit the ground floor office.
          </div>
        </div>

        {deskAlertSent ? (
          <div
            style={{
              padding: '10px',
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '6px',
              fontSize: '12px',
              color: '#065f46',
              marginBottom: '14px',
              textAlign: 'center',
            }}
          >
            ✓ Priority reminder logged with BH-3 Caretaker Desk: "Resident Aarav Sharma requested status check for Ticket #{complaint.id}."
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={onSendAlert}
            disabled={deskAlertSent}
          >
            <Send size={14} />
            <span>{deskAlertSent ? 'Alert Dispatched' : 'Send Caretaker Desk Reminder'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ReopenTicketModalProps {
  complaintId: string;
  reopenReason: string;
  reopenError: string;
  onChangeReason: (val: string) => void;
  onSubmit: () => void;
  onClose: () => void;
}

const ReopenTicketModal: React.FC<ReopenTicketModalProps> = ({
  complaintId,
  reopenReason,
  reopenError,
  onChangeReason,
  onSubmit,
  onClose,
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '6px',
              background: '#fef2f2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#dc2626',
            }}
          >
            <RotateCcw size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px' }}>Report Incomplete Repair / Defect Persists</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>
              Escalate Work Order #{complaintId} to Senior Supervisor
            </div>
          </div>
        </div>

        <p style={{ fontSize: '12px', color: '#475569', marginBottom: '12px', lineHeight: '1.4' }}>
          If the fixture is still malfunctioning or the fault recurred, explain the defect below. This will re-open the ticket and assign a senior supervisor for priority re-inspection.
        </p>

        <div className="form-group">
          <label className="form-label" htmlFor="tracking-reopen-reason">
            Describe the persistent defect or incomplete repair <span className="required">*</span>
          </label>
          <textarea
            id="tracking-reopen-reason"
            rows={3}
            className="form-textarea"
            placeholder="e.g., The washbasin tap is still dripping continuously from the spindle, or the fan still hums loudly and regulator speed 5 does not work."
            value={reopenReason}
            onChange={(e) => onChangeReason(e.target.value)}
          />
          {reopenError && <div className="form-error">{reopenError}</div>}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-danger btn-sm" onClick={onSubmit}>
            Submit Defect & Reopen Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

