import React from 'react';
import {
  Edit3,
  AlertTriangle,
  ArrowLeft,
  Send,
  MapPin,
  Clock,
  ShieldCheck
} from 'lucide-react';
import type { ComplaintFormData } from '../types';
import { SafetyBadge, CategoryIcon } from '../components/StatusBadge';
import { getMaintenanceUnitForCategory } from '../complaintUtils';

interface ReviewSubmitScreenProps {
  formData: ComplaintFormData;
  onEdit: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

export const ReviewSubmitScreen: React.FC<ReviewSubmitScreenProps> = ({
  formData,
  onEdit,
  onSubmit,
  isSubmitting = false,
}) => {
  return (
    <div className="content-area" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Progress Steps Header */}
      <div className="steps-indicator">
        <div className="step-item completed">
          <div className="step-circle">✓</div>
          <span className="step-label">Issue Details</span>
        </div>
        <div className="step-connector completed" />
        <div className="step-item active">
          <div className="step-circle">2</div>
          <span className="step-label">Review & Submit</span>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h1 className="card-title" style={{ fontSize: '16px' }}>
              Review Work Order Details
            </h1>
            <p style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
              Confirm your hostel maintenance requisition before it is routed to the facility ward supervisor.
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onEdit} id="review-edit-btn">
            <Edit3 size={13} /> Edit Details
          </button>
        </div>

        <div className="card-body">
          {/* Urgent Hazard Priority Banner */}
          {formData.isSafetyConcern && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '6px',
                background: '#fef2f2',
                border: '1px solid #fecaca',
                marginBottom: '16px',
              }}
            >
              <AlertTriangle size={20} color="#dc2626" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '12px', color: '#991b1b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>Urgent Life Safety Protocol Tagged</span>
                  <SafetyBadge />
                </div>
                <div style={{ fontSize: '11px', color: '#b91c1c', marginTop: '2px' }}>
                  Fast-tracked under the 2-hour safety SLA. Duty floor supervisor and emergency maintenance workshop alerted upon submission.
                </div>
              </div>
            </div>
          )}

          {/* Details Summary Grid (Responsive) */}
          <div className="summary-grid-2col" style={{ marginBottom: '16px' }}>
            {/* Category & Subtype */}
            <div
              style={{
                padding: '12px 14px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
              }}
            >
              <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                Discipline & Fixture
              </div>
              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginTop: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <CategoryIcon category={formData.category} size={16} />
                <span>{formData.subCategory || formData.category || 'Not Selected'}</span>
              </div>
              <div style={{ fontSize: '11px', color: '#1d4ed8', marginTop: '2px' }}>
                Assigned Division: <strong>{getMaintenanceUnitForCategory(formData.category)}</strong>
              </div>
            </div>

            {/* Location & Slot */}
            <div
              style={{
                padding: '12px 14px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
              }}
            >
              <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                Location & Accessibility
              </div>
              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginTop: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <MapPin size={15} color="#475569" />
                <span>{formData.room}</span>
              </div>
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                {formData.block} • {formData.floor}
              </div>
            </div>
          </div>

          {/* Student Class / Availability Window */}
          <div
            style={{
              padding: '10px 14px',
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: '6px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              color: '#1e40af',
            }}
          >
            <Clock size={16} />
            <span>
              Resident Presence Window: <strong>{formData.preferredSlot || '04:30 PM – 07:00 PM (Post-Lecture Window)'}</strong>
            </span>
          </div>

          {/* Description Section */}
          <div
            style={{
              padding: '14px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              marginBottom: '16px',
            }}
          >
            <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: '4px' }}>
              Problem Symptoms Logged
            </div>
            <p style={{ fontSize: '13px', color: '#1e293b', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
              {formData.description}
            </p>
          </div>

          {/* Attached Photo Preview if present */}
          {formData.imagePreviewUrl && (
            <div
              style={{
                padding: '12px 14px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                marginBottom: '16px',
              }}
            >
              <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: '6px' }}>
                Attached Inspection Photograph
              </div>
              <img
                src={formData.imagePreviewUrl}
                alt="Submitted photo"
                style={{ maxHeight: '140px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
            </div>
          )}

          {/* Institutional Routing Notice */}
          <div
            style={{
              padding: '10px 14px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#475569',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <div>
              Registered by: <strong>Aarav Sharma</strong> (Reg: 12204918)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={14} color="#16a34a" />
              <span>Hostel Care SLA clock initiates immediately upon submission.</span>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid #e2e8f0',
              paddingTop: '16px',
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onEdit} id="review-back-btn">
              <ArrowLeft size={14} /> Back to Edit
            </button>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={onSubmit}
              disabled={isSubmitting}
              id="confirm-submit-btn"
            >
              <Send size={15} />
              <span>{isSubmitting ? 'Routing Ticket...' : 'Confirm & Submit Ticket'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
