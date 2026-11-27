import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Star,
  RotateCcw,
  AlertTriangle,
  LayoutDashboard,
  ClipboardCheck
} from 'lucide-react';
import type { Complaint, FeedbackData } from '../types';
import { StatusBadge } from '../components/StatusBadge';

interface FeedbackScreenProps {
  complaint: Complaint;
  onBack: () => void;
  onSubmitFeedback: (complaintId: string, feedback: FeedbackData) => void;
  onReopenComplaint: (complaintId: string, reason: string) => void;
  onReturnDashboard: () => void;
}

export const FeedbackScreen: React.FC<FeedbackScreenProps> = ({
  complaint,
  onBack,
  onSubmitFeedback,
  onReopenComplaint,
  onReturnDashboard,
}) => {
  const [isResolved, setIsResolved] = useState<boolean>(true);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [qualityRating, setQualityRating] = useState<number>(5);
  const [punctualityRating, setPunctualityRating] = useState<number>(5);
  const [testedInPresence, setTestedInPresence] = useState<boolean>(true);
  const [comment, setComment] = useState<string>('');
  const [unresolvedReason, setUnresolvedReason] = useState<string>('');
  const [submittedFeedback, setSubmittedFeedback] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isResolved) {
      if (rating === 0) {
        setErrors({ rating: 'Please click on a star rating from 1 to 5 to record your workmanship satisfaction.' });
        return;
      }
      onSubmitFeedback(complaint.id, {
        isResolved: true,
        rating,
        qualityRating,
        punctualityRating,
        comment: comment.trim() || 'Work inspected and verified operating normally in Room 412.',
        submittedAt: 'Today, Just now',
      });
      setSubmittedFeedback(true);
    } else {
      if (!unresolvedReason.trim()) {
        setErrors({ unresolvedReason: 'Please describe what is still malfunctioning (e.g. mention if the tap still drips, the fan continues humming, or the chair armrest is loose) so the supervisor can arrange proper rework.' });
        return;
      }
      onReopenComplaint(complaint.id, unresolvedReason.trim());
    }
  };

  if (submittedFeedback) {
    return (
      <div className="content-area" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
        <div className="card" style={{ padding: '36px 32px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: '#ecfdf5',
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              border: '2px solid #a7f3d0',
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
            Work Verification Recorded
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px', lineHeight: '1.5' }}>
            Maintenance verification for Ticket <strong style={{ color: '#2563eb' }}>{complaint.id}</strong> has been logged in the LPU Hostel Care portal. The work order is now closed.
          </p>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              padding: '16px',
              marginBottom: '24px',
              textAlign: 'left',
              fontSize: '13px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#64748b' }}>Assigned Technician:</span>
              <strong>{complaint.assignedWorker.name} ({complaint.assignedWorker.role})</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#64748b' }}>Fixture / System:</span>
              <strong>{complaint.subCategory || complaint.category}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: '#64748b' }}>Student Rating:</span>
              <span style={{ color: '#b45309', fontWeight: 600 }}>{'★'.repeat(rating)} ({rating}/5 Stars)</span>
            </div>
            {comment && (
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '8px', marginTop: '8px' }}>
                <span style={{ color: '#64748b' }}>Student Verification Notes: </span>
                <span style={{ color: '#0f172a' }}>"{comment}"</span>
              </div>
            )}
          </div>

          <button
            className="btn btn-primary"
            onClick={onReturnDashboard}
            id="feedback-return-dashboard-btn"
            style={{ margin: '0 auto' }}
          >
            <LayoutDashboard size={16} />
            <span>Return to Dashboard</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="content-area" style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button className="btn btn-secondary btn-sm" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <h1 className="page-title" style={{ fontSize: '20px' }}>
              Student Work Verification & Sign-off
            </h1>
            <p className="page-subtitle">
              Verify repair completion for Ticket #{complaint.id} • {complaint.room} ({complaint.block})
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        {/* Repair Summary Details Header */}
        <div className="card-header" style={{ background: '#f8fafc', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
              Completed Repair Record
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', marginTop: '2px' }}>
              {complaint.subCategory || complaint.category} • {complaint.room}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <StatusBadge status="Resolved" />
            <span style={{ fontSize: '11px', color: '#64748b' }}>
              Completed: {complaint.resolution?.completedAt || 'Today, 12:45 PM'}
            </span>
          </div>
        </div>

        <div className="card-body">
          {/* Repair Work Details & Notes */}
          <div
            style={{
              padding: '14px 16px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              marginBottom: '20px',
              fontSize: '13px',
            }}
          >
            <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
              Technician Handover Notes & Work Done:
            </div>
            <p style={{ color: '#475569', lineHeight: '1.5', margin: 0 }}>
              {complaint.resolution?.repairNotes ||
                'Inspected fixture, replaced worn component from central store stock, and verified operational standard before handover.'}
            </p>
            <div style={{ marginTop: '8px', fontSize: '12px', color: '#64748b' }}>
              Attended by: <strong>{complaint.assignedWorker.name}</strong> ({complaint.assignedWorker.role}) • {complaint.maintenanceUnit || 'Ward-3 Central Electrical Division'}
            </div>
          </div>

          <form onSubmit={handleFormSubmit}>
            {/* Core Verification Question */}
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '14px', fontWeight: 600 }}>
                Is the maintenance issue completely resolved and operating properly? <span className="required">*</span>
              </label>

              <div className="satisfaction-grid">
                <div
                  className={`card ${isResolved ? 'selected' : ''}`}
                  onClick={() => setIsResolved(true)}
                  style={{
                    padding: '14px 16px',
                    cursor: 'pointer',
                    border: isResolved ? '2px solid #16a34a' : '1px solid #e2e8f0',
                    background: isResolved ? '#f0fdf4' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.15s ease',
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isResolved ? '#16a34a' : '#f1f5f9',
                      color: isResolved ? '#ffffff' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: isResolved ? '#166534' : '#0f172a' }}>
                      Yes, completely resolved
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                      Tested in room; appliance operates normally without defects.
                    </div>
                  </div>
                </div>

                <div
                  className={`card ${!isResolved ? 'selected' : ''}`}
                  onClick={() => setIsResolved(false)}
                  style={{
                    padding: '14px 16px',
                    cursor: 'pointer',
                    border: !isResolved ? '2px solid #dc2626' : '1px solid #e2e8f0',
                    background: !isResolved ? '#fef2f2' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.15s ease',
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: !isResolved ? '#dc2626' : '#f1f5f9',
                      color: !isResolved ? '#ffffff' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <XCircle size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: !isResolved ? '#991b1b' : '#0f172a' }}>
                      No, defect persists / incomplete
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                      Fixture still malfunctions or symptoms have recurred.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resolved Path: Star Rating & Detailed Feedback */}
            {isResolved ? (
              <div style={{ marginTop: '20px' }}>
                {/* On-site inspection verification checkbox */}
                <div
                  style={{
                    padding: '12px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '13px',
                  }}
                >
                  <input
                    type="checkbox"
                    id="tested-checkbox"
                    checked={testedInPresence}
                    onChange={(e) => setTestedInPresence(e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <label htmlFor="tested-checkbox" style={{ cursor: 'pointer', color: '#334155' }}>
                    I confirmed that the fixture/appliance was tested and is currently operational.
                  </label>
                </div>

                {/* Overall Star Rating */}
                <div className="form-group" style={{ textAlign: 'center', padding: '12px 0' }}>
                  <label className="form-label" style={{ fontSize: '13px', marginBottom: '8px' }}>
                    Overall Workmanship & Service Rating
                  </label>
                  <div
                    className="star-rating"
                    style={{ justifyContent: 'center', gap: '8px' }}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={30}
                        className={`star-rating-star ${
                          (hoverRating || rating) >= star ? 'filled' : ''
                        }`}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => {
                          setRating(star);
                          if (errors.rating) setErrors({});
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#b45309', marginTop: '6px' }}>
                    {rating === 5 && 'Satisfactory - Fixture operating normally without issues.'}
                    {rating === 4 && 'Good - Work completed properly.'}
                    {rating === 3 && 'Acceptable - Basic repair completed.'}
                    {rating === 2 && 'Substandard - Delayed or messy repair.'}
                    {rating === 1 && 'Unsatisfactory - Poor execution.'}
                  </div>
                  {errors.rating && <div className="form-error">{errors.rating}</div>}
                </div>

                {/* Sub-ratings: Punctuality and Cleanliness */}
                <div className="ratings-grid-2col" style={{ padding: '14px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#0f172a', marginBottom: '6px' }}>
                      Technician Punctuality
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setPunctualityRating(s)}
                          style={{
                            background: punctualityRating >= s ? '#2563eb' : '#e2e8f0',
                            color: punctualityRating >= s ? '#ffffff' : '#64748b',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {s}★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#0f172a', marginBottom: '6px' }}>
                      Room Cleanliness & Behavior
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setQualityRating(s)}
                          style={{
                            background: qualityRating >= s ? '#2563eb' : '#e2e8f0',
                            color: qualityRating >= s ? '#ffffff' : '#64748b',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {s}★
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Written Comments */}
                <div className="form-group">
                  <label className="form-label" htmlFor="feedback-comment">
                    Student Verification Remarks (Optional)
                  </label>
                  <textarea
                    id="feedback-comment"
                    rows={3}
                    className="form-textarea"
                    placeholder="e.g., Technician arrived within schedule, replaced the capacitor, and verified fan speed at 5 before leaving."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '16px',
                  }}
                >
                  <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ background: '#16a34a', borderColor: '#16a34a' }}
                    id="submit-feedback-btn"
                  >
                    <ClipboardCheck size={16} />
                    <span>Submit Sign-off & Close Ticket</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Unresolved / Reopen Path */
              <div style={{ marginTop: '16px' }}>
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '6px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 700,
                      color: '#b91c1c',
                      fontSize: '13px',
                    }}
                  >
                    <AlertTriangle size={16} />
                    <span>Submitting Rework Requisition</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#991b1b', marginTop: '4px', lineHeight: '1.4' }}>
                    Reopening will automatically notify the Floor Supervisor and reassign the ticket with urgent re-inspection priority.
                  </p>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="unresolved-reason">
                    Explain what is still malfunctioning or incomplete <span className="required">*</span>
                  </label>
                  <textarea
                    id="unresolved-reason"
                    rows={4}
                    className="form-textarea"
                    placeholder="Describe specific defects (e.g., washbasin tap is still dripping from the threaded spindle, or fan capacitor was replaced but regulator still does not adjust speed)."
                    value={unresolvedReason}
                    onChange={(e) => {
                      setUnresolvedReason(e.target.value);
                      if (errors.unresolvedReason) setErrors({});
                    }}
                  />
                  {errors.unresolvedReason && (
                    <div className="form-error">{errors.unresolvedReason}</div>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '16px',
                  }}
                >
                  <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    id="reopen-ticket-btn"
                  >
                    <RotateCcw size={15} />
                    <span>Reopen Ticket & Alert Supervisor</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
