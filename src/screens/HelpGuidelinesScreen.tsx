import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  HelpCircle,
  Search,
  X,
  UserCheck,
  Wrench,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldAlert,
  ArrowUp,
  RotateCcw,
  BookOpen,
  ClipboardList,
  MessageSquare,
  LifeBuoy,
  Info,
  Eye,
  Lock,
  ArrowLeft
} from 'lucide-react';
import type { ActiveScreen } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { HelpCard } from '../components/help/HelpCard';
import { GuideStepList } from '../components/help/GuideStepList';
import { FaqAccordion } from '../components/help/FaqAccordion';
import {
  HELP_TOC_ITEMS,
  STUDENT_GUIDE_STEPS,
  COMPLAINT_STATUS_GUIDE,
  REPORTING_CHECKLIST,
  STAFF_GUIDE_STEPS,
  HELP_FAQS,
  TROUBLESHOOTING_ITEMS,
  type FaqItem
} from '../data/helpContent';

interface HelpGuidelinesScreenProps {
  onNavigateScreen: (screen: ActiveScreen) => void;
}

type GuideFocusMode = 'all' | 'student' | 'staff';
type FaqCategoryFilter = 'All' | FaqItem['category'];

const QUICK_SEARCH_TAGS = ['submit', 'status', 'photo', 'reopen', 'under review', 'official'];

export const HelpGuidelinesScreen: React.FC<HelpGuidelinesScreenProps> = ({
  onNavigateScreen,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [guideMode, setGuideMode] = useState<GuideFocusMode>('all');
  const [activeTocId, setActiveTocId] = useState<string>('help-overview');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(['faq-submit']);
  const [faqCategory, setFaqCategory] = useState<FaqCategoryFilter>('All');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  const topRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  // Track scroll position for back-to-top button and active TOC section
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);

      const sectionIds = HELP_TOC_ITEMS.map((item) => item.id);
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveTocId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTocId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Filtered content when user searches
  const filteredStudentSteps = useMemo(() => {
    if (!isSearching) return STUDENT_GUIDE_STEPS;
    return STUDENT_GUIDE_STEPS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.description.toLowerCase().includes(normalizedQuery) ||
        (s.tip && s.tip.toLowerCase().includes(normalizedQuery))
    );
  }, [isSearching, normalizedQuery]);

  const filteredStatuses = useMemo(() => {
    if (!isSearching) return COMPLAINT_STATUS_GUIDE;
    return COMPLAINT_STATUS_GUIDE.filter(
      (item) =>
        item.status.toLowerCase().includes(normalizedQuery) ||
        item.summary.toLowerCase().includes(normalizedQuery) ||
        item.workflowNote.toLowerCase().includes(normalizedQuery)
    );
  }, [isSearching, normalizedQuery]);

  const filteredChecklist = useMemo(() => {
    if (!isSearching) return REPORTING_CHECKLIST;
    return REPORTING_CHECKLIST.filter((line) =>
      line.toLowerCase().includes(normalizedQuery)
    );
  }, [isSearching, normalizedQuery]);

  const showReportingExamples = useMemo(() => {
    if (!isSearching) return true;
    const exampleText =
      'good poor example leaking continuously bathroom tap block floor safety emergency channels prototype';
    return (
      filteredChecklist.length > 0 || exampleText.includes(normalizedQuery)
    );
  }, [isSearching, normalizedQuery, filteredChecklist.length]);

  const filteredStaffSteps = useMemo(() => {
    if (!isSearching) return STAFF_GUIDE_STEPS;
    return STAFF_GUIDE_STEPS.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        s.description.toLowerCase().includes(normalizedQuery) ||
        (s.tip && s.tip.toLowerCase().includes(normalizedQuery))
    );
  }, [isSearching, normalizedQuery]);

  const showInternalNoteExplainer = useMemo(() => {
    if (!isSearching) return true;
    const text = 'internal staff note student visible update simulate stage tracker';
    return text.includes(normalizedQuery);
  }, [isSearching, normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    return HELP_FAQS.filter((faq) => {
      const matchesCat = faqCategory === 'All' || faq.category === faqCategory;
      if (!matchesCat) return false;
      if (!isSearching) return true;
      return (
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery) ||
        faq.category.toLowerCase().includes(normalizedQuery) ||
        faq.keywords.some((kw) => kw.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [faqCategory, isSearching, normalizedQuery]);

  const filteredTroubleshooting = useMemo(() => {
    if (!isSearching) return TROUBLESHOOTING_ITEMS;
    return TROUBLESHOOTING_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.symptoms.toLowerCase().includes(normalizedQuery) ||
        item.escalation.toLowerCase().includes(normalizedQuery) ||
        item.steps.some((step) => step.toLowerCase().includes(normalizedQuery))
    );
  }, [isSearching, normalizedQuery]);

  // Section visibility respects both guideMode and search results
  const showStudentSections = guideMode === 'all' || guideMode === 'student';
  const showStaffSections = guideMode === 'all' || guideMode === 'staff';

  const hasAnySearchMatch =
    (showStudentSections && (filteredStudentSteps.length > 0 || showReportingExamples)) ||
    filteredStatuses.length > 0 ||
    (showStaffSections && (filteredStaffSteps.length > 0 || showInternalNoteExplainer)) ||
    filteredFaqs.length > 0 ||
    filteredTroubleshooting.length > 0;

  const totalMatches =
    (showStudentSections ? filteredStudentSteps.length + filteredChecklist.length : 0) +
    filteredStatuses.length +
    (showStaffSections ? filteredStaffSteps.length : 0) +
    filteredFaqs.length +
    filteredTroubleshooting.length;

  const handleToggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectQuickGuide = (mode: 'student' | 'staff', sectionId: string) => {
    setGuideMode(mode);
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 40);
  };

  const visibleTocItems = HELP_TOC_ITEMS.filter((item) => {
    if (guideMode === 'all') return true;
    return item.audience === 'all' || item.audience === guideMode;
  });

  return (
    <div className="content-area help-page" ref={topRef}>
      {/* Top Action Bar */}
      <div className="page-header" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="help-prototype-pill">
            <Info size={12} />
            <span>Academic Demonstration Prototype Guide</span>
          </span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onNavigateScreen('dashboard')}
        >
          <ArrowLeft size={14} />
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* A. Help Center Header */}
      <section id="help-overview" className="card help-hero-card">
        <div className="help-hero-inner">
          <div className="help-hero-badge">
            <BookOpen size={14} />
            <span>LPU Hostel Care (FixLoop) • Support & Documentation</span>
          </div>

          <h1 className="help-hero-title">How can we help you?</h1>
          <p className="help-hero-subtitle">
            Find instructions, understand the complaint process, and learn how to use LPU FixLoop.
          </p>

          <p className="help-hero-intro">
            LPU Hostel Care (also referred to as <strong>LPU FixLoop</strong>) helps hostel
            residents submit room or common-area maintenance requests, track every stage from
            submission to resolution, verify completed repairs, and test how hostel maintenance
            staff manage ticket progress in a transparent workflow.
          </p>

          {/* Help Search Bar */}
          <div className="help-search-wrapper">
            <Search size={17} className="help-search-icon" />
            <input
              type="text"
              className="help-search-input"
              placeholder="Search help guides, complaint statuses, FAQs, or troubleshooting..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search Help & Guidelines"
              id="help-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="help-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear help search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Search Quick Chips & Result Counter */}
          <div className="help-search-meta">
            <div className="help-quick-chips">
              <span className="help-chips-label">Popular topics:</span>
              {QUICK_SEARCH_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`help-chip ${normalizedQuery === tag ? 'active' : ''}`}
                  onClick={() => setSearchQuery(normalizedQuery === tag ? '' : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {isSearching && (
              <div className="help-search-count">
                Showing <strong>{totalMatches}</strong> matching item{totalMatches === 1 ? '' : 's'} for "{searchQuery}"
              </div>
            )}
          </div>

          {/* Quick-Access Cards: Student Help & Staff Help */}
          <div className="help-quick-grid">
            <HelpCard
              title="Student Help & Reporting Guide"
              description="Learn how to log a maintenance ticket, attach a photo, save your reference ID, track live updates, and verify or reopen repairs."
              badgeText="7 Steps"
              icon={<UserCheck size={20} />}
              accentColor="blue"
              actionLabel="View Student Guide"
              active={guideMode === 'student'}
              onClick={() => handleSelectQuickGuide('student', 'student-guide')}
            />

            <HelpCard
              title="Staff & Workflow Management Guide"
              description="Understand how hostel supervisors review tickets, assign technicians, handle parts delays, and advance stages in this prototype."
              badgeText="9 Steps"
              icon={<Wrench size={20} />}
              accentColor="navy"
              actionLabel="View Staff Guide"
              active={guideMode === 'staff'}
              onClick={() => handleSelectQuickGuide('staff', 'staff-guide')}
            />
          </div>
        </div>
      </section>

      {/* Audience Filter Bar + Mobile TOC */}
      <div className="help-controls-bar">
        <div className="help-mode-tabs" role="tablist" aria-label="Guide view filter">
          <button
            type="button"
            role="tab"
            aria-selected={guideMode === 'all'}
            className={`btn btn-sm ${guideMode === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setGuideMode('all')}
          >
            All Help Topics
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={guideMode === 'student'}
            className={`btn btn-sm ${guideMode === 'student' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setGuideMode('student')}
          >
            Student Guide
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={guideMode === 'staff'}
            className={`btn btn-sm ${guideMode === 'staff' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setGuideMode('staff')}
          >
            Staff & Workflow Guide
          </button>
        </div>

        <div className="help-resource-links">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigateScreen('guidelines')}
          >
            <ClipboardList size={13} />
            <span>SLA Turn-Around Times</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigateScreen('emergency')}
            style={{ color: '#b91c1c', borderColor: '#fecaca' }}
          >
            <ShieldAlert size={13} />
            <span>Warden & Emergency Desk</span>
          </button>
        </div>
      </div>

      {/* Main Help Layout: Clickable Table of Contents + Sections */}
      <div className="help-layout-grid">
        {/* Sticky Table of Contents Sidebar */}
        <aside className="help-toc-sidebar" aria-label="Help page table of contents">
          <div className="card help-toc-card">
            <div className="card-header" style={{ padding: '12px 14px' }}>
              <div className="card-title" style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={15} color="#1d4ed8" />
                <span>On This Page</span>
              </div>
            </div>
            <nav className="help-toc-nav">
              {visibleTocItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`help-toc-link ${activeTocId === item.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="help-toc-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                onClick={() => onNavigateScreen('report')}
              >
                Report an Issue Now
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="help-main-column">
          {/* Empty Search State */}
          {isSearching && !hasAnySearchMatch && (
            <div className="card">
              <div className="empty-state">
                <HelpCircle size={42} className="empty-state-icon" />
                <div className="empty-state-title">No help topics matched "{searchQuery}"</div>
                <div className="empty-state-desc">
                  Try searching for keywords like "submitted", "photo", "reference", "reopen",
                  "assign", or "prototype", or reset your search to browse all sections.
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setFaqCategory('All');
                    setGuideMode('all');
                  }}
                >
                  <RotateCcw size={13} />
                  <span>Reset Search & Filters</span>
                </button>
              </div>
            </div>
          )}

          {/* B. Student Guide: How to Use LPU FixLoop */}
          {showStudentSections && (!isSearching || filteredStudentSteps.length > 0) && (
            <section id="student-guide" className="card help-section-card">
              <div className="card-header help-section-header">
                <div>
                  <div className="help-section-eyebrow">For Hostel Residents</div>
                  <h2 className="help-section-title">Student Guide: How to Use LPU FixLoop</h2>
                  <p className="help-section-desc">
                    Follow these 7 steps to submit a hostel maintenance complaint, track progress,
                    and confirm completion.
                  </p>
                </div>
                <span className="help-count-pill">
                  {filteredStudentSteps.length} {filteredStudentSteps.length === 1 ? 'Step' : 'Steps'}
                </span>
              </div>
              <div className="card-body">
                <GuideStepList
                  steps={filteredStudentSteps}
                  variant="student"
                  onNavigateScreen={onNavigateScreen}
                />
              </div>
            </section>
          )}

          {/* C. Understanding Complaint Statuses */}
          {(!isSearching || filteredStatuses.length > 0) && (
            <section id="complaint-statuses" className="card help-section-card">
              <div className="card-header help-section-header">
                <div>
                  <div className="help-section-eyebrow">Workflow Lifecycle</div>
                  <h2 className="help-section-title">Understanding Complaint Statuses</h2>
                  <p className="help-section-desc">
                    Every work order uses the exact status labels and colors shown below across the
                    Dashboard, Status Tracker, and Complaint History.
                  </p>
                </div>
              </div>
              <div className="card-body">
                <div className="help-status-grid">
                  {filteredStatuses.map((item) => (
                    <div key={item.status} className="help-status-card">
                      <div className="help-status-card-header">
                        <StatusBadge status={item.status} />
                        <span className="help-status-raw">Stage: {item.status}</span>
                      </div>
                      <p className="help-status-summary">{item.summary}</p>
                      <p className="help-status-note">{item.workflowNote}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* D. Maintenance Reporting Guidelines */}
          {showStudentSections && (!isSearching || showReportingExamples) && (
            <section id="reporting-guidelines" className="card help-section-card">
              <div className="card-header help-section-header">
                <div>
                  <div className="help-section-eyebrow">Best Practices</div>
                  <h2 className="help-section-title">Maintenance Reporting Guidelines</h2>
                  <p className="help-section-desc">
                    Accurate details help the supervisor route your request to the right maintenance
                    cell with the right replacement parts on the first visit.
                  </p>
                </div>
              </div>
              <div className="card-body">
                {/* Checklist */}
                {filteredChecklist.length > 0 && (
                  <div className="help-checklist-box">
                    <h3 className="help-subsection-title">Before Submitting Checklist</h3>
                    <ul className="help-checklist">
                      {filteredChecklist.map((point, idx) => (
                        <li key={idx} className="help-checklist-item">
                          <CheckCircle2 size={16} className="help-checklist-icon" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Good vs Poor Description Example */}
                <div className="help-examples-grid">
                  <div className="help-example-card help-example-good">
                    <div className="help-example-header">
                      <CheckCircle2 size={16} color="#059669" />
                      <span>Good Description Example</span>
                    </div>
                    <blockquote className="help-example-quote">
                      "Water is leaking continuously from the bathroom tap in Block X, Floor 3. The
                      leakage started this morning."
                    </blockquote>
                    <p className="help-example-why">
                      Includes the exact fixture, block and floor location, symptom behavior
                      (continuous leak), and when it began.
                    </p>
                  </div>

                  <div className="help-example-card help-example-poor">
                    <div className="help-example-header">
                      <XCircle size={16} color="#dc2626" />
                      <span>Poor Description Example</span>
                    </div>
                    <blockquote className="help-example-quote">
                      "Bathroom problem. Please fix."
                    </blockquote>
                    <p className="help-example-why">
                      Missing block/floor/room specifics, fixture type (tap, drain, cistern), and
                      actual fault symptoms—delaying triage and spare parts selection.
                    </p>
                  </div>
                </div>

                {/* Emergency Channels Notice */}
                <div className="help-emergency-callout">
                  <AlertTriangle size={20} color="#dc2626" className="help-emergency-icon" />
                  <div className="help-emergency-content">
                    <div className="help-emergency-title">
                      Urgent Safety & Emergency Situations
                    </div>
                    <p className="help-emergency-text">
                      While you can flag urgent hazards in the form (&lt; 2-hour SLA tag), students
                      must report immediate safety threats—such as active electrical sparking,
                      burning smells, burst mains flooding, or medical emergencies—directly through
                      official hostel emergency or security channels (BH-3 Warden / Caretaker Desk
                      at Ext 3412 or Central Control Room at +91 1824-500222) rather than relying
                      only on this prototype.
                    </p>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onNavigateScreen('emergency')}
                    >
                      <ShieldAlert size={13} />
                      <span>Open Warden & Emergency Contacts</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* E. Staff Guide: Managing Maintenance Requests */}
          {showStaffSections && (!isSearching || filteredStaffSteps.length > 0 || showInternalNoteExplainer) && (
            <section id="staff-guide" className="card help-section-card">
              <div className="card-header help-section-header">
                <div>
                  <div className="help-section-eyebrow">For Hostel Staff & Prototype Testing</div>
                  <h2 className="help-section-title">Staff Guide: Managing Maintenance Requests</h2>
                  <p className="help-section-desc">
                    Step-by-step workflow for reviewing, assigning, updating, resolving, and
                    re-inspecting hostel maintenance requests.
                  </p>
                </div>
                <span className="help-count-pill">
                  {filteredStaffSteps.length} {filteredStaffSteps.length === 1 ? 'Step' : 'Steps'}
                </span>
              </div>
              <div className="card-body">
                {filteredStaffSteps.length > 0 && (
                  <GuideStepList
                    steps={filteredStaffSteps}
                    variant="staff"
                    onNavigateScreen={onNavigateScreen}
                  />
                )}

                {/* Internal Staff Notes vs Student-Visible Updates Explainer */}
                {showInternalNoteExplainer && (
                  <div className="help-notes-comparison">
                    <h3 className="help-subsection-title">
                      Internal Staff Notes vs. Student-Visible Updates
                    </h3>
                    <div className="help-examples-grid">
                      <div className="help-note-card">
                        <div className="help-note-card-header">
                          <Eye size={16} color="#1d4ed8" />
                          <span>Student-Visible Updates (Implemented)</span>
                        </div>
                        <p className="help-note-card-text">
                          Displayed directly in the <strong>Status Tracker</strong> and{' '}
                          <strong>Resolution & Feedback</strong> screens: includes the Operational
                          Milestone Update banner, Next Operational Step, Operational Delay Notices
                          (when Blocked), Maintenance Stage Progress timeline, and Technician
                          Handover Notes.
                        </p>
                      </div>

                      <div className="help-note-card">
                        <div className="help-note-card-header">
                          <Lock size={16} color="#475569" />
                          <span>Internal Staff Notes (Operational Concept)</span>
                        </div>
                        <p className="help-note-card-text">
                          In full production workflows, internal staff notes store private
                          supervisor coordination or store-requisition remarks hidden from students.{' '}
                          <strong>Prototype Note:</strong> Private internal-only staff notes and a
                          separate staff portal are not implemented in this demonstration build; all
                          status changes are tested via the Status Tracker&apos;s{' '}
                          <em>Simulate Stage</em> controls.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* F. Frequently Asked Questions */}
          {(!isSearching || filteredFaqs.length > 0) && (
            <section id="help-faqs" className="card help-section-card">
              <div className="card-header help-section-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div className="help-section-eyebrow">Quick Answers</div>
                  <h2 className="help-section-title">Frequently Asked Questions</h2>
                  <p className="help-section-desc">
                    Click any question below to expand detailed answers aligned with LPU Hostel
                    Care&apos;s actual features.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setOpenFaqIds(filteredFaqs.map((f) => f.id))}
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setOpenFaqIds([])}
                  >
                    Collapse All
                  </button>
                </div>
              </div>
              <div className="card-body">
                {/* FAQ Category Filter Pills */}
                <div className="help-faq-filters">
                  {(['All', 'General', 'Reporting', 'Tracking', 'Staff & Workflow', 'Resolution'] as FaqCategoryFilter[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`btn btn-sm ${
                          faqCategory === cat ? 'btn-primary' : 'btn-secondary'
                        }`}
                        onClick={() => setFaqCategory(cat)}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                {filteredFaqs.length === 0 ? (
                  <div className="empty-state" style={{ padding: '24px 12px' }}>
                    <MessageSquare size={30} className="empty-state-icon" />
                    <div className="empty-state-title">No FAQs in this category match your filter</div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '10px' }}
                      onClick={() => setFaqCategory('All')}
                    >
                      Show All FAQ Categories
                    </button>
                  </div>
                ) : (
                  <FaqAccordion
                    items={filteredFaqs}
                    openIds={openFaqIds}
                    onToggle={handleToggleFaq}
                  />
                )}
              </div>
            </section>
          )}

          {/* G. Troubleshooting */}
          {(!isSearching || filteredTroubleshooting.length > 0) && (
            <section id="help-troubleshooting" className="card help-section-card">
              <div className="card-header help-section-header">
                <div>
                  <div className="help-section-eyebrow">Self-Service Diagnostics</div>
                  <h2 className="help-section-title">Troubleshooting Common Issues</h2>
                  <p className="help-section-desc">
                    Resolve form validation, dashboard filtering, image attachment, or browser
                    display issues quickly.
                  </p>
                </div>
              </div>
              <div className="card-body">
                <div className="help-troubleshooting-grid">
                  {filteredTroubleshooting.map((item) => (
                    <div key={item.id} className="help-trouble-card">
                      <div className="help-trouble-header">
                        <LifeBuoy size={17} color="#1d4ed8" />
                        <h3 className="help-trouble-title">{item.title}</h3>
                      </div>
                      <p className="help-trouble-symptom">{item.symptoms}</p>
                      <ul className="help-trouble-steps">
                        {item.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ul>
                      <div className="help-trouble-escalation">
                        <strong>When to contact support:</strong> {item.escalation}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="help-support-banner">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: '#0f172a' }}>
                      Still need assistance with a hostel facility issue?
                    </div>
                    <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                      Contact the BH-3 Caretaker Desk (Ground Floor, B-Wing • Intercom Ext 3412) or
                      view 24x7 campus emergency contacts.
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigateScreen('emergency')}
                  >
                    <ShieldAlert size={14} />
                    <span>Warden & Emergency Desk</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Bottom Back to Top Control */}
          <div className="help-bottom-bar">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={scrollToTop}
            >
              <ArrowUp size={14} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Back-to-Top Button when scrolled */}
      {showBackToTop && (
        <button
          type="button"
          className="help-floating-top-btn"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={16} />
          <span>Top</span>
        </button>
      )}
    </div>
  );
};
