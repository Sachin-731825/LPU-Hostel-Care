import type { ActiveScreen, ComplaintStatus } from '../types';

export interface HelpTocItem {
  id: string;
  label: string;
  audience: 'all' | 'student' | 'staff';
}

export interface GuideStepItem {
  stepNumber: number;
  title: string;
  description: string;
  tip?: string;
  actionLabel?: string;
  targetScreen?: ActiveScreen;
}

export interface StatusGuideItem {
  status: ComplaintStatus;
  summary: string;
  workflowNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Reporting' | 'Tracking' | 'Staff & Workflow' | 'Resolution';
  keywords: string[];
}

export interface TroubleshootingItem {
  id: string;
  title: string;
  symptoms: string;
  steps: string[];
  escalation: string;
}

export const HELP_TOC_ITEMS: HelpTocItem[] = [
  { id: 'help-overview', label: 'Overview & Quick Access', audience: 'all' },
  { id: 'student-guide', label: 'Student Guide (7 Steps)', audience: 'student' },
  { id: 'complaint-statuses', label: 'Complaint Statuses', audience: 'all' },
  { id: 'reporting-guidelines', label: 'Reporting Guidelines', audience: 'student' },
  { id: 'staff-guide', label: 'Staff & Workflow Guide (9 Steps)', audience: 'staff' },
  { id: 'help-faqs', label: 'Frequently Asked Questions', audience: 'all' },
  { id: 'help-troubleshooting', label: 'Troubleshooting', audience: 'all' },
];

export const STUDENT_GUIDE_STEPS: GuideStepItem[] = [
  {
    stepNumber: 1,
    title: 'Access the Student Portal',
    description:
      'Open the application to land on the Student Maintenance Portal (Dashboard). Here you can see your active requests, urgent safety alerts, resolved count, and recent BH-3 facility advisories.',
    tip: 'Use the left sidebar (or the menu icon on mobile) to switch between Dashboard, Report an Issue, Status Tracker, Resolution & Feedback, and Complaint History.',
    actionLabel: 'Go to Dashboard',
    targetScreen: 'dashboard',
  },
  {
    stepNumber: 2,
    title: 'Report a Maintenance Problem',
    description:
      'Click "Report Maintenance Issue" and choose a Maintenance Discipline (Electrical, Plumbing, Carpentry, Masonry, Cleaning, or Appliance/WiFi) and specific fixture. Select your location type (My Assigned Room or Common Facility), Hostel Block, Floor, Room/Area, and Resident Presence / Visit Window. Enter clear problem symptoms (at least 10 characters), optionally attach a photo (up to 2 MB), and check the Urgent Life Safety flag only if it is an immediate hazard.',
    tip: 'You can click one of the quick scenario templates at the top of the form to pre-fill common hostel issues and test the workflow.',
    actionLabel: 'Open Report Form',
    targetScreen: 'report',
  },
  {
    stepNumber: 3,
    title: 'Submit the Request',
    description:
      'Click "Next: Review Work Order" to inspect your entered details on the Review & Submit screen. Verify the assigned maintenance division, room location, visit window, symptom description, and optional image preview. Use "Back to Edit" if anything needs correction, then click "Confirm & Submit Ticket".',
    tip: 'Make sure the selected visit window matches when you or a roommate can open the room for the technician.',
  },
  {
    stepNumber: 4,
    title: 'Save the Request Reference',
    description:
      'Immediately after submission, the Submission Confirmation screen displays your unique generated ticket reference (for example, LPU-HC-2026-4891). Click "Copy ID" to copy it to your clipboard.',
    tip: 'Keeping your ticket ID makes it easy to search in the top navigation bar, look up records in Complaint History, or reference it at the Hostel Caretaker Desk.',
  },
  {
    stepNumber: 5,
    title: 'Track Your Request',
    description:
      'Click "Track Work Order Status" from confirmation, or click "Track" beside any ticket in the Dashboard or Complaint History. The Maintenance Status Tracker displays the current status badge, the 4-pillar Tracking Clarity Overview (What Happened, Who is Responsible, What Happens Next, and Scheduled Attendance), and the Maintenance Stage Progress timeline.',
    tip: 'You can also click the notification bell in the top bar to jump straight to recent ticket updates.',
    actionLabel: 'Open Status Tracker',
    targetScreen: 'tracking',
  },
  {
    stepNumber: 6,
    title: 'Check Updates',
    description:
      'Review the Operational Milestone Update banner, any Operational Notice (if work is paused under Blocked / Delayed due to parts), and completed/upcoming steps on the Maintenance Stage Progress timeline. If you need assistance adjusting a visit window, click "Hostel Caretaker Helpdesk" in the tracker to view intercom details or log a desk reminder.',
    tip: 'To demonstrate stage transitions in this prototype, use the "Simulate Stage" selector or "Step Next" button in the Status Tracker header.',
  },
  {
    stepNumber: 7,
    title: 'Review the Resolution',
    description:
      'When the status reaches "Repair Complete" (Resolved), click "Verify & Sign-off" to inspect the technician handover notes. Confirm whether the issue is completely resolved: if fixed, submit your star ratings and verification remarks to close the ticket ("Verified & Closed"); if the fault persists, choose "No, defect persists / incomplete" (or click "Report Incomplete" in the Status Tracker) to reopen the ticket with priority re-inspection.',
    tip: 'Always test the repaired fan, tap, socket, or furniture item before submitting final sign-off.',
    actionLabel: 'View Resolution & Feedback',
    targetScreen: 'feedback',
  },
];

export const COMPLAINT_STATUS_GUIDE: StatusGuideItem[] = [
  {
    status: 'Submitted',
    summary: 'Your maintenance request has been recorded and assigned a ticket reference.',
    workflowNote: 'Initial state immediately after you click "Confirm & Submit Ticket". SLA tracking begins.',
  },
  {
    status: 'Under Review',
    summary: 'A hostel supervisor has reviewed and acknowledged your request before dispatch.',
    workflowNote: 'Corresponds to staff acknowledgment and triage: checking symptoms, room access slot, and store spares.',
  },
  {
    status: 'Assigned',
    summary: 'The request has been assigned to a responsible technician or maintenance unit.',
    workflowNote: 'Displays the allocated technician name, role, maintenance unit, and scheduled attendance slot.',
  },
  {
    status: 'In Progress',
    summary: 'Active maintenance work has started on site.',
    workflowNote: 'The technician is inspecting the fixture, replacing parts, or carrying out the repair.',
  },
  {
    status: 'Blocked',
    summary: 'Work is temporarily delayed awaiting replacement parts or external dependencies.',
    workflowNote: 'Shows an Operational Notice banner with the delay reason and revised attendance ETA.',
  },
  {
    status: 'Resolved',
    summary: 'The technician has marked the repair complete with handover notes.',
    workflowNote: 'Displayed as "Repair Complete". Awaits your verification sign-off or incomplete-work reopen.',
  },
  {
    status: 'Reopened',
    summary: 'The issue requires further attention because the defect persisted after repair.',
    workflowNote: 'Triggered when a student reports an incomplete repair; escalates priority for re-inspection.',
  },
  {
    status: 'Closed',
    summary: 'You verified the repair and submitted sign-off feedback.',
    workflowNote: 'Displayed as "Verified & Closed". Ticket moves to final completed archive state.',
  },
];

export const REPORTING_CHECKLIST: string[] = [
  'Select the correct maintenance discipline (Electrical, Plumbing, Carpentry, Masonry, Cleaning, or Appliance/WiFi) and fixture subtype.',
  'Provide the exact hostel block, floor level, and room number (or common area name such as "Common Washroom B-Wing").',
  'Describe the exact symptoms clearly rather than writing vague one-line messages.',
  'Mention when the issue started and whether it happens continuously or under specific conditions (e.g., when plugging in a charger).',
  'Choose a Resident Presence / Visit Window when you or your roommate can open the room.',
  'Attach a clear photograph (JPG, PNG, or WEBP under 2 MB) if visual inspection helps identify parts needed.',
  'Check existing active tickets on your Dashboard before submitting to avoid duplicate requests for the same unresolved problem.',
  'Copy and keep your generated ticket reference number (LPU-HC-2026-XXXX) for follow-ups.',
];

export const STAFF_GUIDE_STEPS: GuideStepItem[] = [
  {
    stepNumber: 1,
    title: 'Open the Portal & Status Tracker',
    description:
      'In this demonstration prototype, staff workflow controls are built directly into the Status Tracker rather than a separate staff login portal. Open any ticket from the Dashboard or Complaint History using "Track" or "View Details".',
    tip: 'Filter by "Active", "Submitted", "Under Review", or "Reopened" in the Dashboard or Complaint History to locate tickets needing attention.',
    actionLabel: 'Open Complaint History',
    targetScreen: 'history',
  },
  {
    stepNumber: 2,
    title: 'Review Incoming Requests',
    description:
      'Check newly logged tickets in the "Submitted" state, prioritizing any ticket marked with the red "Safety Priority" badge (which carries a < 2-hour emergency turn-around guideline).',
  },
  {
    stepNumber: 3,
    title: 'Check Issue Details and Location',
    description:
      'Inspect the Complaint & Location Details card for the exact Hostel Block, Floor, Room or Common Facility, Student Access Window, symptom description, and any attached photo evidence.',
  },
  {
    stepNumber: 4,
    title: 'Acknowledge the Request (Move to Under Review)',
    description:
      'Advance the ticket from "Submitted" to "Under Review" (via "Step Next (Review)" or the "Simulate Stage" dropdown in the Status Tracker header) to signal that a supervisor has acknowledged and triaged the defect.',
  },
  {
    stepNumber: 5,
    title: 'Assign the Request to Maintenance Staff',
    description:
      'Advance the stage to "Assigned" so the ticket routes to the appropriate maintenance division (Electrical, Plumbing, Carpentry, Network Ops, or Allied Facilities) and displays the assigned technician details and visit window.',
  },
  {
    stepNumber: 6,
    title: 'Update the Status as Work Progresses',
    description:
      'Move the ticket to "In Progress" when the technician begins on-site repair. If spare parts are unavailable in Central Store, set the stage to "Blocked" so an Operational Notice with a revised ETA appears.',
  },
  {
    stepNumber: 7,
    title: 'Provide Progress Updates Visible to Students',
    description:
      'Each stage transition automatically updates the student-facing Operational Milestone Update banner, Next Operational Step card, and Maintenance Stage Progress timeline so residents know what is happening.',
  },
  {
    stepNumber: 8,
    title: 'Record Resolution Details Before Marking Resolved',
    description:
      'Before or upon setting the stage to "Resolved" (displayed as "Repair Complete"), ensure repair notes and replaced spare parts are recorded. The student can then review these handover notes on the Resolution & Feedback screen.',
  },
  {
    stepNumber: 9,
    title: 'Handle Reopened Requests for Further Work',
    description:
      'If a student submits "Report Incomplete" or marks the issue unresolved in feedback, the ticket automatically enters "Reopened" with high-priority escalation and appends their defect explanation to the timeline. Re-inspect and resolve again once rework is complete.',
  },
];

export const HELP_FAQS: FaqItem[] = [
  {
    id: 'faq-submit',
    question: '1. How do I submit a maintenance request?',
    answer:
      'Click "Report an Issue" in the sidebar or "Report Maintenance Issue" on the Dashboard. Select a maintenance discipline and fixture, verify your hostel block, floor, room, and visit window, enter at least 10 characters describing the symptoms, optionally attach an image (up to 2 MB), click "Next: Review Work Order", and finally click "Confirm & Submit Ticket".',
    category: 'Reporting',
    keywords: ['submit', 'create', 'report', 'new request', 'form'],
  },
  {
    id: 'faq-ref-number',
    question: '2. How do I find my request reference number?',
    answer:
      'Your ticket reference number (formatted like LPU-HC-2026-4891) appears immediately on the Submission Confirmation screen with a "Copy ID" button. You can also find all past and active reference numbers anytime in the Dashboard table ("Hostel Maintenance Records") or under "Complaint History" in the sidebar.',
    category: 'Tracking',
    keywords: ['reference', 'id', 'ticket number', 'copy', 'find'],
  },
  {
    id: 'faq-wrong-info',
    question: '3. What should I do if I enter the wrong information?',
    answer:
      'Before final submission, click "Edit Details" or "Back to Edit" on the Review Work Order screen to fix any field. After a ticket is already submitted, the prototype does not support editing submitted fields directly—contact the Hostel Caretaker Desk (Ground Floor B-Wing, Ext 3412) via the Status Tracker helpdesk modal or submit a corrected request if needed.',
    category: 'Reporting',
    keywords: ['wrong', 'mistake', 'edit', 'change', 'incorrect'],
  },
  {
    id: 'faq-statuses',
    question: '4. What does each complaint status mean?',
    answer:
      'Submitted means the ticket is logged; Under Review means a supervisor has acknowledged and triaged it; Assigned means a technician and visit slot are allocated; In Progress means repair work is underway; Blocked / Delayed means work is paused waiting on spare parts; Repair Complete (Resolved) means the technician finished and awaits your verification; Reopened means further rework is needed; and Verified & Closed (Closed) means you confirmed the fix.',
    category: 'Tracking',
    keywords: ['status', 'meaning', 'submitted', 'under review', 'assigned', 'in progress', 'blocked', 'resolved', 'reopened', 'closed'],
  },
  {
    id: 'faq-acknowledged',
    question: '5. How do I know whether my complaint has been acknowledged?',
    answer:
      'Once a supervisor reviews your ticket, the status badge changes from "Submitted" to "Under Review", the Operational Milestone Update banner updates with triage details, and "Supervisor Review & Triage" is marked completed in your Maintenance Stage Progress timeline.',
    category: 'Tracking',
    keywords: ['acknowledged', 'under review', 'reviewed', 'confirmed'],
  },
  {
    id: 'faq-assigned',
    question: '6. What happens if my complaint is assigned?',
    answer:
      'When your request reaches "Assigned", the Status Tracker shows the Assigned Technician card (name, role, and Caretaker Desk intercom), the responsible maintenance division, and the Scheduled Visit Window during which the technician plans to attend.',
    category: 'Tracking',
    keywords: ['assigned', 'technician', 'worker', 'visit window', 'schedule'],
  },
  {
    id: 'faq-photo',
    question: '7. Can I attach a photograph?',
    answer:
      'Yes. Step 1 of the Report Maintenance Issue form includes an optional "Inspection Photo Evidence" dropzone. You can upload JPG, PNG, or WEBP image files up to 2 MB, or use the built-in sample photo buttons to test how photo evidence appears on the Review and Status Tracker screens.',
    category: 'Reporting',
    keywords: ['photo', 'image', 'picture', 'upload', 'attachment', '2mb'],
  },
  {
    id: 'faq-unresolved',
    question: '8. What should I do if my issue is still unresolved?',
    answer:
      'If a ticket is marked "Repair Complete" (Resolved) but the problem continues, open the Status Tracker and click "Report Incomplete", or open "Resolution & Feedback", select "No, defect persists / incomplete", describe what is still wrong, and submit. The ticket changes to "Reopened" with safety priority escalation. For active delays, use the Caretaker Desk reminder modal or check Warden & Emergency Desk contacts.',
    category: 'Resolution',
    keywords: ['unresolved', 'still broken', 'reopen', 'incomplete', 'persists'],
  },
  {
    id: 'faq-another',
    question: '9. Can I submit another complaint for a different problem?',
    answer:
      'Yes. You can submit separate tickets for distinct maintenance problems (for example, a ceiling fan fault and a broken chair) so each routes to its respective division. However, please avoid creating duplicate tickets for the same ongoing issue.',
    category: 'Reporting',
    keywords: ['another', 'multiple', 'duplicate', 'second complaint'],
  },
  {
    id: 'faq-internal-vs-student',
    question: '10. What is the difference between an internal note and a student update?',
    answer:
      'In hostel maintenance operations, student-visible updates are status messages, milestone timelines, delay notices, and handover repair notes shown to residents so they know what action is being taken and when a technician will visit. Internal staff notes are private technician or supervisor coordination remarks not meant for students. Note: In this current front-end prototype, private internal staff notes are not implemented—all milestone updates and repair notes shown in the Status Tracker are visible to the user.',
    category: 'Staff & Workflow',
    keywords: ['internal note', 'student update', 'private', 'staff', 'visible'],
  },
  {
    id: 'faq-resolved',
    question: '11. What happens when a complaint is marked resolved?',
    answer:
      'When a ticket is set to Resolved (shown as the green "Repair Complete" badge), the Status Tracker enables "Verify & Sign-off" and "Report Incomplete". Opening Resolution & Feedback lets you inspect technician handover notes, confirm the fixture works, submit a 1–5 star rating and remarks, and close the ticket as "Verified & Closed".',
    category: 'Resolution',
    keywords: ['resolved', 'repair complete', 'feedback', 'sign-off', 'closed'],
  },
  {
    id: 'faq-official',
    question: '12. Is LPU FixLoop / LPU Hostel Care an official LPU service?',
    answer:
      'No. LPU Hostel Care (also referred to as LPU FixLoop in this project) is an academic demonstration prototype built to illustrate a transparent hostel maintenance workflow. It stores sample data locally in your browser (localStorage), has no backend server, and is not an officially authorized Lovely Professional University (LPU) maintenance service. For real campus emergencies or hostel repairs, contact official LPU hostel authorities directly.',
    category: 'General',
    keywords: ['official', 'lpu', 'prototype', 'academic', 'real', 'authorized'],
  },
];

export const TROUBLESHOOTING_ITEMS: TroubleshootingItem[] = [
  {
    id: 'ts-submit-fails',
    title: 'Request submission fails',
    symptoms: 'Clicking "Next: Review Work Order" or "Confirm & Submit Ticket" does not advance.',
    steps: [
      'Check the form for red inline validation messages under any field.',
      'Ensure you selected a Maintenance Discipline card (the card should show a blue border and checkmark).',
      'Verify that the symptom description has at least 10 characters.',
      'Make sure you clicked "Confirm & Submit Ticket" on Step 2 (Review & Submit), as Step 1 only opens the review screen.',
    ],
    escalation: 'If the browser storage is full or blocked, try clearing old demo tickets or refreshing the tab.',
  },
  {
    id: 'ts-missing-fields',
    title: 'Required fields are missing',
    symptoms: 'Validation blocks progression even though location details look filled.',
    steps: [
      'Confirm that Hostel Block, Floor Level, Room Number / Specific Area, and Resident Presence / Visit Window are all non-empty.',
      'If you switched between "My Assigned Room" and "Common Facility", verify the room field did not get cleared.',
      'Confirm a Maintenance Discipline and symptom description (10+ characters) are filled.',
    ],
    escalation: 'Use one of the "Common Hostel Maintenance Scenarios" quick-fill buttons on the Report screen to verify form behavior.',
  },
  {
    id: 'ts-not-visible',
    title: 'Request is not visible in the dashboard',
    symptoms: 'A newly submitted or older ticket does not appear in the Hostel Maintenance Records table.',
    steps: [
      'Check the status filter buttons above the table (All, Active, Submitted, Under Review, etc.) and click "All".',
      'Look at the top navigation search bar—if a search keyword is entered, click the "×" button to clear it.',
      'Open "Complaint History" in the sidebar to verify the ticket appears in the full list.',
      'Remember that tickets persist only in the current browser\'s localStorage; opening a different browser or incognito window resets to sample tickets.',
    ],
    escalation: 'If you urgently need help with a real hostel repair, contact the Caretaker Desk (Ext 3412) directly.',
  },
  {
    id: 'ts-status-not-updating',
    title: 'A status update is not appearing',
    symptoms: 'The complaint remains at the same status after submitting or waiting.',
    steps: [
      'This prototype runs locally in your browser without a live university backend, so external staff updates do not push automatically.',
      'Open the ticket in the Status Tracker and use "Simulate Stage" or "Step Next" in the top-right header to test status progression.',
      'If you submitted feedback or reopened a ticket, verify you are viewing the same ticket ID in the Status Tracker.',
    ],
    escalation: 'For real-world status inquiries, call the BH-3 Warden / Caretaker Desk via the Warden & Emergency Desk page.',
  },
  {
    id: 'ts-image-not-displaying',
    title: 'An uploaded image is not displaying',
    symptoms: 'Selected photo does not preview or shows an error message.',
    steps: [
      'Ensure the file is an image format (JPG, PNG, or WEBP) and smaller than 2 MB.',
      'Check below the upload dropzone for a red error notice explaining file type or size limits.',
      'If using the "Load Fan Photo" or "Load Tap Photo" demo buttons, ensure you have an active internet connection since sample thumbnails load externally.',
    ],
    escalation: 'Photo attachments are optional—you can remove the image and still submit your request.',
  },
  {
    id: 'ts-page-not-loading',
    title: 'The browser page does not load correctly',
    symptoms: 'Layout looks broken, buttons do not respond, or the screen appears blank.',
    steps: [
      'Reload the page (Ctrl+R / Cmd+R) and verify JavaScript is enabled in your browser.',
      'On mobile or narrow windows, tap the hamburger menu (≡) at the top-left to open the navigation drawer.',
      'If corrupted local data prevents rendering, clear site storage for this origin in browser DevTools (key: lpu_hostel_care_complaints_v2) and reload.',
    ],
    escalation: 'If an actual safety or maintenance emergency cannot be reported online, contact the BH-3 Caretaker Desk (Ext 3412) or Central Control Room (+91 1824-500222) immediately.',
  },
];
