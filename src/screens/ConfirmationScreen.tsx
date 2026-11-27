import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Clock,
  ArrowRight,
  LayoutDashboard,
  Check
} from 'lucide-react';
import type { Complaint } from '../types';
import { SafetyBadge } from '../components/StatusBadge';

interface ConfirmationScreenProps {
  complaint: Complaint;
  onTrackComplaint: () => void;
  onReturnDashboard: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  complaint,
  onTrackComplaint,
  onReturnDashboard,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(complaint.id)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {
          setCopied(false);
        });
    }
  };

  return (
    <div className="content-area" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
      <div className="card" style={{ padding: '36px 32px' }}>
        {/* Success Indicator */}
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
          <CheckCircle2 size={38} />
        </div>

        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
          Maintenance Request Registered
        </h1>
        <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '480px', margin: '0 auto 20px', lineHeight: '1.5' }}>
          Your work order has been assigned to the <strong>{complaint.maintenanceUnit || 'Hostel Maintenance Division'}</strong>. A technician will attend during your scheduled room window.
        </p>

        {/* Generated Reference Number Card */}
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
            padding: '18px',
            marginBottom: '20px',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: '12px',
              marginBottom: '14px',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>
                Generated Ticket Reference
              </div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#2563eb' }}>
                {complaint.id}
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="btn btn-secondary btn-sm"
              title="Copy Ticket Reference ID"
            >
              {copied ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy ID'}</span>
            </button>
          </div>

          <div className="summary-grid-2col" style={{ fontSize: '13px' }}>
            <div>
              <span style={{ color: '#64748b' }}>Fixture / System: </span>
              <strong style={{ color: '#0f172a' }}>
                {complaint.subCategory || complaint.category}
              </strong>
            </div>
            <div>
              <span style={{ color: '#64748b' }}>Hostel Location: </span>
              <strong style={{ color: '#0f172a' }}>{complaint.room} ({complaint.block})</strong>
            </div>
            <div>
              <span style={{ color: '#64748b' }}>Access Window: </span>
              <strong style={{ color: '#0f172a' }}>
                {complaint.preferredSlot || '04:30 PM – 07:00 PM (Post-Lecture Window)'}
              </strong>
            </div>
            <div>
              <span style={{ color: '#64748b' }}>Routed Division: </span>
              <strong style={{ color: '#2563eb' }}>
                {complaint.maintenanceUnit || 'Ward-3 Central Electrical Division'}
              </strong>
            </div>
          </div>

          {complaint.isSafetyConcern && (
            <div
              style={{
                marginTop: '14px',
                padding: '10px 12px',
                background: '#fef2f2',
                borderRadius: '6px',
                border: '1px solid #fecaca',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: '#b91c1c',
              }}
            >
              <SafetyBadge />
              <span>Urgent Safety Protocol: Flagged for high-priority supervisor review under 2-hour SLA.</span>
            </div>
          )}
        </div>

        {/* Expected SLA Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '13px',
            color: '#1e40af',
            background: '#eff6ff',
            padding: '12px 14px',
            borderRadius: '6px',
            border: '1px solid #bfdbfe',
            marginBottom: '24px',
          }}
        >
          <Clock size={16} />
          <span>Expected Technician Attendance: <strong>{complaint.preferredSlot || '04:30 PM – 07:00 PM today'}</strong></span>
        </div>

        {/* Sequential Next Steps Guide */}
        <div style={{ textAlign: 'left', marginBottom: '24px', padding: '14px 16px', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
            What Happens Next:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: '#334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700 }}>1</span>
              <span>Supervisor verifies the ticket details and requisitions necessary spares from central stores.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700 }}>2</span>
              <span>Technician is dispatched to attend your room during your designated access slot.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700 }}>3</span>
              <span>You inspect and test the repaired fixture before giving your student verification sign-off.</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary"
            onClick={onReturnDashboard}
            id="confirmation-dashboard-btn"
          >
            <LayoutDashboard size={15} />
            <span>Return to Dashboard</span>
          </button>
          <button
            className="btn btn-primary"
            onClick={onTrackComplaint}
            id="confirmation-track-btn"
          >
            <span>Track Work Order Status</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};
