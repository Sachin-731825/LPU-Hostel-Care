import React, { useState } from 'react';
import {
  UploadCloud,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  X,
  Camera,
  CheckCircle2,
  Home,
  Building
} from 'lucide-react';
import type { ComplaintFormData } from '../types';
import { CATEGORIES_WITH_INFO, FLOOR_OPTIONS, HOSTEL_OPTIONS, AVAILABILITY_SLOTS } from '../mockData';
import { CategoryIcon } from '../components/StatusBadge';

interface ReportIssueScreenProps {
  formData: ComplaintFormData;
  setFormData: React.Dispatch<React.SetStateAction<ComplaintFormData>>;
  onNext: () => void;
  onCancel: () => void;
}

export const ReportIssueScreen: React.FC<ReportIssueScreenProps> = ({
  formData,
  setFormData,
  onNext,
  onCancel,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [locationType, setLocationType] = useState<'myRoom' | 'common'>(
    formData.room === 'Room 412' && formData.block.includes('BH-3') ? 'myRoom' : 'common'
  );

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.category) {
      newErrors.category = 'Please select a maintenance discipline (e.g., Electrical, Plumbing, Carpentry) to route your ticket to the correct workshop cell.';
    }
    if (!formData.block) {
      newErrors.block = 'Please select your hostel block (e.g., BH-3) so the floor caretaker can inspect the location.';
    }
    if (!formData.floor) {
      newErrors.floor = 'Please select the floor level where the repair is required.';
    }
    if (!formData.room.trim()) {
      newErrors.room = 'Please enter your room number (e.g., Room 412) or the specific common facility location.';
    }
    if (!formData.preferredSlot) {
      newErrors.preferredSlot = 'Please select a visit window when either you or your roommate will be present in the room.';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Please describe the fault symptoms (e.g., describe if the fan hums, the tap leaks, or the socket sparks).';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Please provide at least 10 characters detailing the symptoms to help the technician bring the correct replacement parts.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  const handleLocationToggle = (type: 'myRoom' | 'common') => {
    setLocationType(type);
    if (type === 'myRoom') {
      setFormData((prev) => ({
        ...prev,
        block: 'BH-3 (Boys Hostel 3)',
        floor: '4th Floor',
        room: 'Room 412',
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        block: 'BH-3 (Boys Hostel 3)',
        floor: '4th Floor',
        room: 'Common Washroom B-Wing',
      }));
    }
    if (errors.block || errors.floor || errors.room) {
      setErrors((prev) => ({ ...prev, block: '', floor: '', room: '' }));
    }
  };

  const selectedCatObj = CATEGORIES_WITH_INFO.find((c) => c.name === formData.category);

  const handleSampleImage = (type: string) => {
    if (type === 'electrical') {
      setFormData((prev) => ({
        ...prev,
        imagePreviewUrl: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=500&auto=format&fit=crop&q=60',
      }));
    } else if (type === 'plumbing') {
      setFormData((prev) => ({
        ...prev,
        imagePreviewUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60',
      }));
    }
    if (errors.image) {
      setErrors((prev) => ({ ...prev, image: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        image: 'Please select a valid image file (JPG, PNG, or WEBP) to attach photo evidence.',
      }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: 'Image size exceeds 2 MB. Please attach a compressed image to ensure fast loading.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, image: '' }));
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        imagePreviewUrl: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="content-area" style={{ maxWidth: '840px', margin: '0 auto' }}>
      {/* Two-Step Progress Header */}
      <div className="steps-indicator">
        <div className="step-item active">
          <div className="step-circle">1</div>
          <span className="step-label">Issue Details</span>
        </div>
        <div className="step-connector" />
        <div className="step-item">
          <div className="step-circle">2</div>
          <span className="step-label">Review & Submit</span>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h1 className="card-title" style={{ fontSize: '16px' }}>
              Hostel Maintenance Request Form
            </h1>
            <p style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
              Provide accurate location, symptoms, and room accessibility window for technician routing.
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onCancel}>
            <ArrowLeft size={13} /> Return to Dashboard
          </button>
        </div>

        <form onSubmit={handleNextClick} className="card-body">
          {/* Quick Hostel Templates */}
          <div style={{ marginBottom: '20px', padding: '12px 14px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
              Common Hostel Maintenance Scenarios (Click to Pre-fill):
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    category: 'Plumbing',
                    subCategory: 'Washroom Basin Tap / Angle Stop Valve',
                    description: 'Washbasin tap leaking continuously from the spindle gland nut, causing heavy puddle and slip hazard near washroom threshold.',
                    isSafetyConcern: true,
                  }));
                  setErrors({});
                }}
              >
                <CategoryIcon category="Plumbing" size={13} />
                <span>Leaking Washroom Tap</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    category: 'Electrical',
                    subCategory: 'Ceiling Fan / Regulator',
                    description: 'Ceiling fan makes loud grinding noise and spins at sluggish RPM even on regulator speed 5. Blades were checked and are balanced.',
                    isSafetyConcern: false,
                  }));
                  setErrors({});
                }}
              >
                <CategoryIcon category="Electrical" size={13} />
                <span>Broken Ceiling Fan</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    category: 'Carpentry',
                    subCategory: 'Study Chair / Armrest & Gas Lift Cylinder',
                    description: 'Study chair right armrest is cracked and the pneumatic height-adjustment cylinder sinks whenever seated.',
                    isSafetyConcern: false,
                  }));
                  setErrors({});
                }}
              >
                <CategoryIcon category="Carpentry" size={13} />
                <span>Damaged Study Chair</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    category: 'Electrical',
                    subCategory: 'Wall Switchboard / 3-Pin Power Socket',
                    description: 'Desk 3-pin power socket sparking intermittently with buzzing noise when laptop adapter is plugged in.',
                    isSafetyConcern: true,
                  }));
                  setErrors({});
                }}
                style={{ color: '#dc2626', borderColor: '#fca5a5' }}
              >
                <AlertTriangle size={13} color="#dc2626" />
                <span>Electrical Switch Fault (Hazard)</span>
              </button>
            </div>
          </div>

          {/* 1. Category Selection */}
          <div className="form-group">
            <label className="form-label">
              Maintenance Discipline <span className="required">*</span>
            </label>
            <div className="category-grid">
              {CATEGORIES_WITH_INFO.map((cat) => {
                const isSelected = formData.category === cat.name;
                return (
                  <div
                    key={cat.name}
                    className={`category-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        category: cat.name,
                        subCategory: cat.subCategories[0] || '',
                      }));
                      if (errors.category) {
                        setErrors((prev) => ({ ...prev, category: '' }));
                      }
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div
                      className="category-icon"
                      style={{
                        background: isSelected ? '#dbeafe' : '#f1f5f9',
                      }}
                    >
                      <CategoryIcon category={cat.name} size={18} />
                    </div>
                    <div className="category-name">{cat.name}</div>
                    <div className="category-desc">{cat.desc}</div>
                    {isSelected && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          color: '#1d4ed8',
                        }}
                      >
                        <CheckCircle2 size={14} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {errors.category && <div className="form-error">{errors.category}</div>}
          </div>

          {/* 1.1 Sub-Category Selection */}
          {selectedCatObj && (
            <div className="form-group" style={{ background: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <label className="form-label" htmlFor="sub-category-select">
                Specific Fixture or Appliance:
              </label>
              <select
                id="sub-category-select"
                className="form-select"
                value={formData.subCategory}
                onChange={(e) => setFormData((prev) => ({ ...prev, subCategory: e.target.value }))}
              >
                {selectedCatObj.subCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 2. Smart Location Selection Toggle */}
          <div className="form-group">
            <label className="form-label">
              Location Type <span className="required">*</span>
            </label>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
              <button
                type="button"
                className={`btn btn-sm ${locationType === 'myRoom' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleLocationToggle('myRoom')}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <Home size={14} />
                <span>My Assigned Room (BH-3, Room 412)</span>
              </button>
              <button
                type="button"
                className={`btn btn-sm ${locationType === 'common' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleLocationToggle('common')}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                <Building size={14} />
                <span>Common Facility (Washroom / Corridor / Lift)</span>
              </button>
            </div>

            <div className="form-grid-2col">
              <div className="form-group">
                <label className="form-label" htmlFor="block-select">
                  Hostel Block <span className="required">*</span>
                </label>
                <select
                  id="block-select"
                  className="form-select"
                  value={formData.block}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, block: e.target.value }));
                    if (errors.block) setErrors((prev) => ({ ...prev, block: '' }));
                  }}
                >
                  <option value="">-- Select Hostel Block --</option>
                  {HOSTEL_OPTIONS.map((hostel) => (
                    <option key={hostel} value={hostel}>
                      {hostel}
                    </option>
                  ))}
                </select>
                {errors.block && <div className="form-error">{errors.block}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="floor-select">
                  Floor Level <span className="required">*</span>
                </label>
                <select
                  id="floor-select"
                  className="form-select"
                  value={formData.floor}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, floor: e.target.value }));
                    if (errors.floor) setErrors((prev) => ({ ...prev, floor: '' }));
                  }}
                >
                  <option value="">-- Select Floor --</option>
                  {FLOOR_OPTIONS.map((fl) => (
                    <option key={fl} value={fl}>
                      {fl}
                    </option>
                  ))}
                </select>
                {errors.floor && <div className="form-error">{errors.floor}</div>}
              </div>
            </div>

            <div className="form-grid-2col">
              <div className="form-group">
                <label className="form-label" htmlFor="room-input">
                  Room Number or Specific Area <span className="required">*</span>
                </label>
                <input
                  id="room-input"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Room 412, Corridor B-Wing, 4th Floor Washroom"
                  value={formData.room}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, room: e.target.value }));
                    if (errors.room) setErrors((prev) => ({ ...prev, room: '' }));
                  }}
                />
                {errors.room && <div className="form-error">{errors.room}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="slot-select">
                  Resident Presence / Visit Window <span className="required">*</span>
                </label>
                <select
                  id="slot-select"
                  className="form-select"
                  value={formData.preferredSlot}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, preferredSlot: e.target.value }));
                    if (errors.preferredSlot) setErrors((prev) => ({ ...prev, preferredSlot: '' }));
                  }}
                >
                  <option value="">-- Choose When Room is Open --</option>
                  {AVAILABILITY_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.preferredSlot && <div className="form-error">{errors.preferredSlot}</div>}
              </div>
            </div>
          </div>

          {/* 3. Description Field */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" htmlFor="desc-textarea">
                Detailed Problem Symptoms <span className="required">*</span>
              </label>
              <span style={{ fontSize: '11px', color: '#64748b' }}>
                {formData.description.length} characters
              </span>
            </div>
            <textarea
              id="desc-textarea"
              rows={3}
              className="form-textarea"
              placeholder="Explain the symptom (e.g., ceiling fan motor runs hot and hums without spinning; flush cistern leaks water continuously)."
              value={formData.description}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, description: e.target.value }));
                if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
              }}
            />
            {errors.description && <div className="form-error">{errors.description}</div>}
          </div>

          {/* 4. Inspection Photo Attachment */}
          <div className="form-group">
            <label className="form-label">
              Inspection Photo Evidence <span style={{ color: '#64748b', fontWeight: 'normal' }}>(Optional)</span>
            </label>

            {formData.imagePreviewUrl ? (
              <div
                style={{
                  position: 'relative',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  width: 'fit-content',
                }}
              >
                <img
                  src={formData.imagePreviewUrl}
                  alt="Issue preview"
                  style={{ maxHeight: '140px', display: 'block' }}
                />
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, imagePreviewUrl: '' }))}
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '3px',
                    cursor: 'pointer',
                  }}
                  title="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div>
                <label className="upload-dropzone" style={{ display: 'block' }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  <UploadCloud size={24} color="#1d4ed8" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>Click to browse or drop photograph here</div>
                  <div style={{ fontSize: '10px', color: '#64748b', marginTop: '2px' }}>
                    JPG, PNG, or WEBP up to 2MB
                  </div>
                </label>
                {errors.image && <div className="form-error" style={{ marginTop: '6px' }}>{errors.image}</div>}

                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>Demo sample images:</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSampleImage('electrical')}
                  >
                    <Camera size={11} /> Load Fan Photo
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSampleImage('plumbing')}
                  >
                    <Camera size={11} /> Load Tap Photo
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 5. Urgent Safety Concern Flag */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '6px',
              background: formData.isSafetyConcern ? '#fef2f2' : '#f8fafc',
              border: formData.isSafetyConcern ? '1px solid #fca5a5' : '1px solid #e2e8f0',
              marginBottom: '20px',
            }}
          >
            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={formData.isSafetyConcern}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, isSafetyConcern: e.target.checked }))
                }
                style={{
                  width: '16px',
                  height: '16px',
                  marginTop: '2px',
                  accentColor: '#dc2626',
                  cursor: 'pointer',
                }}
              />
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: formData.isSafetyConcern ? '#991b1b' : '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <AlertTriangle size={15} color={formData.isSafetyConcern ? '#dc2626' : '#64748b'} />
                  Flag as Urgent Life Safety / Property Hazard
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', lineHeight: '1.4' }}>
                  Check this for immediate hazards (e.g., sparking switches, burning smell, pipe burst flooding). Dispatched under the 2-hour emergency turn-around protocol.
                </div>
              </div>
            </label>
          </div>

          {/* Form Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid #e2e8f0',
              paddingTop: '16px',
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" id="submit-next-btn">
              <span>Next: Review Work Order</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
