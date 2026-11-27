import React, { useState, useEffect } from 'react';
import {
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Eye,
  X,
  RotateCcw
} from 'lucide-react';
import type { Complaint } from '../types';
import { StatusBadge, SafetyBadge, CategoryIcon } from '../components/StatusBadge';
import { isActiveComplaintStatus, isResolvedOrClosedStatus } from '../complaintUtils';

interface DashboardScreenProps {
  complaints: Complaint[];
  onReportIssue: () => void;
  onTrackComplaint: (complaintId: string) => void;
  onOpenFeedback?: (complaintId: string) => void;
  searchQuery: string;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  complaints,
  onReportIssue,
  onTrackComplaint,
  searchQuery,
}) => {
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [previewComplaint, setPreviewComplaint] = useState<Complaint | null>(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewComplaint) {
        setPreviewComplaint(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewComplaint]);

  // Stats calculation
  const totalComplaints = complaints.length;
  const activeComplaints = complaints.filter((c) => isActiveComplaintStatus(c.status));
  const activeCount = activeComplaints.length;
  const resolvedCount = complaints.filter((c) => isResolvedOrClosedStatus(c.status)).length;
  const safetyCount = complaints.filter((c) => c.isSafetyConcern).length;

  // Active primary complaint requiring student attention (e.g., earliest active unresolved)
  const activeFocalComplaint = activeComplaints[0];

  // Filtered complaints
  const filteredComplaints = complaints.filter((complaint) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      complaint.id.toLowerCase().includes(query) ||
      complaint.room.toLowerCase().includes(query) ||
      complaint.block.toLowerCase().includes(query) ||
      complaint.category.toLowerCase().includes(query) ||
      complaint.description.toLowerCase().includes(query) ||
      (complaint.subCategory && complaint.subCategory.toLowerCase().includes(query));

    if (!matchesSearch) return false;

    if (selectedStatusFilter === 'All') return true;
    if (selectedStatusFilter === 'Active') {
      return isActiveComplaintStatus(complaint.status);
    }
    if (selectedStatusFilter === 'Resolved') {
      return isResolvedOrClosedStatus(complaint.status);
    }
    if (selectedStatusFilter === 'Safety') {
      return complaint.isSafetyConcern;
    }

    return complaint.status.toLowerCase() === selectedStatusFilter.toLowerCase();
  });

  return (
    <div className="content-area">
      {/* Institutional Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Maintenance Portal</h1>
          <p className="page-subtitle">
            Boys Hostel 3 (BH-3) • Room 412 • Resident: Aarav Sharma (Reg: 12204918)
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={onReportIssue}
          id="dashboard-report-btn"
        >
          <PlusCircle size={16} />
          <span>Report Maintenance Issue</span>
        </button>
      </div>

      {/* Differentiated Metric Cards */}
      <div className="stats-grid">
        <div className="stat-card priority-active">
          <div className="stat-icon-wrapper" style={{ background: '#dbeafe', color: '#1d4ed8' }}>
            <Clock size={20} />
          </div>
          <div>
            <div className="stat-value">{activeCount}</div>
            <div className="stat-label">Active Unresolved Requests</div>
          </div>
        </div>

        <div className="stat-card priority-safety">
          <div className="stat-icon-wrapper" style={{ background: '#fef2f2', color: '#dc2626' }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <div className="stat-value">{safetyCount}</div>
            <div className="stat-label">Urgent Safety Hazards</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: '#ecfdf5', color: '#059669' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="stat-value">{resolvedCount}</div>
            <div className="stat-label">Resolved & Signed Off</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ background: '#f1f5f9', color: '#475569' }}>
            <FolderOpen size={20} />
          </div>
          <div>
            <div className="stat-value">{totalComplaints}</div>
            <div className="stat-label">All Room Tickets</div>
          </div>
        </div>
      </div>

      {/* Active Ticket Attention Banner (Clear Natural Language & Tracking Pillars) */}
      {activeFocalComplaint && (
        <div className="active-focal-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ flex: 1, minWidth: '280px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#1e40af', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                  Current Attention Required
                </span>
                <StatusBadge status={activeFocalComplaint.status} />
                {activeFocalComplaint.isSafetyConcern && <SafetyBadge />}
              </div>

              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
                Ticket {activeFocalComplaint.id}: {activeFocalComplaint.subCategory || activeFocalComplaint.category}
              </div>

              {/* Natural Interface Language Update */}
              <div style={{ fontSize: '13px', color: '#1e3a8a', marginTop: '8px', background: '#eff6ff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #bfdbfe', lineHeight: '1.4' }}>
                <strong>Current Status:</strong> {activeFocalComplaint.latestUpdate}
              </div>

              {/* Explicit Tracking Highlights */}
              <div style={{ display: 'flex', gap: '16px', marginTop: '10px', fontSize: '12px', color: '#475569', flexWrap: 'wrap' }}>
                <div>
                  <span style={{ color: '#64748b' }}>Assigned Unit: </span>
                  <strong>{activeFocalComplaint.maintenanceUnit}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Technician: </span>
                  <strong>{activeFocalComplaint.assignedWorker.name} ({activeFocalComplaint.assignedWorker.role})</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Scheduled Attendance: </span>
                  <strong style={{ color: '#1d4ed8' }}>{activeFocalComplaint.assignedWorker.visitWindow}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '8px' }}>
              <button
                className="btn btn-primary"
                onClick={() => onTrackComplaint(activeFocalComplaint.id)}
                id="active-card-track-btn"
              >
                <span>Track Work Order Progress</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Responsive Two-Column Layout */}
      <div className="dashboard-grid">
        {/* Left Side: Recent Maintenance Complaints Registry */}
        <div className="card">
          <div className="card-header" style={{ flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div className="card-title">Hostel Maintenance Records</div>
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                Inspection history, assigned technician units, and verification sign-offs for Room 412
              </div>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {['All', 'Active', 'Submitted', 'Under Review', 'Assigned', 'In Progress', 'Blocked', 'Resolved', 'Reopened', 'Safety'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedStatusFilter(filter)}
                  className={`btn btn-sm ${
                    selectedStatusFilter === filter ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="table-container">
            {filteredComplaints.length === 0 ? (
              <div className="empty-state">
                <FolderOpen size={40} className="empty-state-icon" />
                <div className="empty-state-title">No matching maintenance tickets</div>
                <div className="empty-state-desc">
                  {searchQuery
                    ? `No complaints match "${searchQuery}" under the "${selectedStatusFilter}" filter.`
                    : `There are currently no maintenance records in the "${selectedStatusFilter}" status.`}
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedStatusFilter('All');
                  }}
                >
                  <RotateCcw size={13} />
                  <span>Reset Status Filters</span>
                </button>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Fixture & Symptom</th>
                    <th>Location</th>
                    <th>Logged / Scheduled</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <div
                          style={{
                            fontWeight: 700,
                            color: '#1d4ed8',
                            cursor: 'pointer',
                          }}
                          onClick={() => setPreviewComplaint(c)}
                          title="Click to view work order details"
                        >
                          {c.id}
                        </div>
                        {c.isSafetyConcern && (
                          <div style={{ marginTop: '4px' }}>
                            <SafetyBadge />
                          </div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              width: '26px',
                              height: '26px',
                              borderRadius: '4px',
                              background: '#f1f5f9',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                          <CategoryIcon category={c.category} size={14} />
                          </span>
                          <div>
                            <div style={{ fontWeight: 600, color: '#0f172a' }}>
                              {c.subCategory || c.category}
                            </div>
                            <div style={{ fontSize: '11px', color: '#64748b' }}>
                              Category: {c.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{c.room}</div>
                        <div style={{ fontSize: '10px', color: '#64748b' }}>
                          {c.block} • {c.floor}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontSize: '11px', fontWeight: 500 }}>{c.createdAt}</div>
                        <div style={{ fontSize: '10px', color: '#64748b' }}>
                          Slot: {c.preferredSlot ? c.preferredSlot.split('(')[0].trim() : 'Post-Lecture'}
                        </div>
                      </td>
                      <td>
                        <StatusBadge status={c.status} />
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setPreviewComplaint(c)}
                            title="Inspect quick details"
                          >
                            <Eye size={12} />
                            <span>Details</span>
                          </button>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => onTrackComplaint(c.id)}
                            title="Open tracking timeline"
                          >
                            <span>Track</span>
                            <ArrowRight size={11} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Side: Institutional Notice Board & SLA Standards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Institutional SLA Standards Card */}
          <div className="card">
            <div className="card-header">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                <ShieldCheck size={16} color="#1d4ed8" />
                <span>Hostel Service Standards</span>
              </div>
            </div>
            <div className="card-body" style={{ fontSize: '12px', lineHeight: '1.5' }}>
              <p style={{ color: '#475569', marginBottom: '10px', fontSize: '11px' }}>
                Standard turn-around times (TAT) for LPU residential maintenance:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px' }}>
                  <span>Safety / Sparking Switch:</span>
                  <strong style={{ color: '#dc2626' }}>&lt; 2 Hours</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px' }}>
                  <span>Plumbing (Leaking Tap):</span>
                  <strong style={{ color: '#0f172a' }}>&lt; 24 Hours</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px' }}>
                  <span>Electrical (Broken Fan):</span>
                  <strong style={{ color: '#0f172a' }}>&lt; 24 Hours</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Carpentry (Damaged Chair):</span>
                  <strong style={{ color: '#0f172a' }}>&lt; 48 Hours</strong>
                </div>
              </div>
              <div style={{ marginTop: '12px', padding: '8px 10px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', fontSize: '11px', color: '#64748b' }}>
                <strong>Hostel Caretaker Desk:</strong> Ground Floor B-Wing. Intercom: Ext 3412.
              </div>
            </div>
          </div>

          {/* Institutional Maintenance Notices */}
          <div className="card">
            <div className="card-header">
              <div
                className="card-title"
                style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Calendar size={15} color="#1d4ed8" />
                <span>BH-3 Facility Advisories</span>
              </div>
            </div>
            <div
              className="card-body"
              style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div style={{ borderLeft: '3px solid #1d4ed8', paddingLeft: '8px' }}>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>Floor 4 Water Purifier Maintenance</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  Routine RO filter servicing today 2:00 PM – 4:00 PM. Floor 3 station remains operational.
                </div>
              </div>
              <div style={{ borderLeft: '3px solid #d97706', paddingLeft: '8px' }}>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>Wi-Fi Access Point Firmware Reboot</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  BH-3 corridor routers undergoing security patch tonight 1:30 AM – 2:30 AM.
                </div>
              </div>
              <div style={{ borderLeft: '3px solid #059669', paddingLeft: '8px' }}>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>Monthly Balcony Drain Inspection</div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  Completed for residential corridors, washrooms, and outer rainwater runoff spouts.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Ticket Inspection Modal (4-Part Tracking Clear View) */}
      {previewComplaint && (
        <div className="modal-overlay" onClick={() => setPreviewComplaint(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #e2e8f0',
                paddingBottom: '12px',
                marginBottom: '14px',
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                  Hostel Work Order Summary
                </div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: '#1d4ed8' }}>
                  {previewComplaint.id}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <StatusBadge status={previewComplaint.status} />
                {previewComplaint.isSafetyConcern && <SafetyBadge />}
                <button
                  onClick={() => setPreviewComplaint(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#64748b',
                    padding: '4px',
                    marginLeft: '4px',
                  }}
                  title="Close (Esc)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', background: '#f8fafc', padding: '10px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                <div>
                  <span style={{ color: '#64748b' }}>Fixture / Subtype: </span>
                  <strong>{previewComplaint.subCategory || previewComplaint.category}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Logged Date: </span>
                  <strong>{previewComplaint.createdAt}</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Location: </span>
                  <strong>{previewComplaint.room} ({previewComplaint.block})</strong>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Access Slot: </span>
                  <strong>{previewComplaint.preferredSlot || 'Post-Lecture Window'}</strong>
                </div>
              </div>

              {/* What Happened */}
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '3px' }}>
                  1. Root Cause Diagnosis (What Happened)
                </div>
                <div style={{ background: '#ffffff', padding: '8px 10px', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  {previewComplaint.rootCauseDiagnosis || previewComplaint.description}
                </div>
              </div>

              {/* Who is Responsible */}
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '3px' }}>
                  2. Assigned Responsibility (Who is Responsible)
                </div>
                <div style={{ background: '#f8fafc', padding: '8px 10px', borderRadius: '4px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, color: '#0f172a' }}>
                      {previewComplaint.assignedWorker.name} ({previewComplaint.assignedWorker.role})
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>
                      Unit: {previewComplaint.maintenanceUnit} • Rating: {previewComplaint.assignedWorker.rating}★
                    </div>
                  </div>
                  <span style={{ fontSize: '11px', color: '#1d4ed8', fontWeight: 600 }}>
                    {previewComplaint.assignedWorker.phone}
                  </span>
                </div>
              </div>

              {/* What Happens Next */}
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '3px' }}>
                  3. Next Operational Step (What Happens Next)
                </div>
                <div style={{ background: '#eff6ff', padding: '8px 10px', borderRadius: '4px', border: '1px solid #bfdbfe', color: '#1e40af' }}>
                  {previewComplaint.nextMilestoneAction || previewComplaint.latestUpdate}
                </div>
              </div>

              {/* When Scheduled */}
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '3px' }}>
                  4. Attendance Schedule
                </div>
                <div style={{ background: '#f8fafc', padding: '8px 10px', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#0f172a' }}>
                  {previewComplaint.assignedWorker.scheduledDate} • {previewComplaint.assignedWorker.visitWindow}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setPreviewComplaint(null)}>
                Close
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const id = previewComplaint.id;
                  setPreviewComplaint(null);
                  onTrackComplaint(id);
                }}
              >
                Track Live Progress
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
