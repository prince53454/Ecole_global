export const GENERATED_IMAGES = {
  heroCampus: '/src/assets/images/ecole_hero_campus_clean_1795702687023.jpg',
  academicsLibrary: '/src/assets/images/ecole_academics_library_1795702670558.jpg',
  boardingResidence: '/src/assets/images/ecole_boarding_residence_1795702672178.jpg',
  holisticSports: '/src/assets/images/ecole_holistic_sports_1795702671565.jpg',
} as const;

export const VERIFIED_URLS = [
  {
    label: 'Official Homepage',
    url: 'https://www.ecoleglobale.com/',
    scope: 'Brand positioning, primary navigation, section architecture, and quick enquiry form',
  },
  {
    label: 'Admission Procedure',
    url: 'https://www.ecoleglobale.com/admission/admission-procedure',
    scope: 'Eligibility (Grades IV–XII), registration requirements, written assessment (English, Science, Math), and interaction flow',
  },
  {
    label: 'Fees Structure',
    url: 'https://www.ecoleglobale.com/admission/fees-structure',
    scope: 'Registration fee (₹25,000), Admission fee (₹1,00,000), Caution deposit (₹1,00,000), annual tuition & boarding, and imprest account',
  },
];

export interface UsabilityIssue {
  id: string;
  title: string;
  category: string;
  severity: 'High Impact' | 'Medium Impact';
  evidenceSource: string;
  problem: string;
  userImpact: string;
  proposedSolution: string;
}

export const USABILITY_ISSUES: UsabilityIssue[] = [
  {
    id: 'UI-01',
    title: 'Excessive Information Density on Homepage & Admission Pages',
    category: 'Information Architecture',
    severity: 'High Impact',
    evidenceSource: 'Homepage & /admission/admission-procedure',
    problem:
      'The homepage stacks school overview, leadership, safety, academics, campus facilities, pastoral care, internationalism, testimonials, and an enquiry block in dense prose-heavy bands, while the admission procedure page combines registration rules, assessment subjects, document checklists, and policy clauses into long unchunked text blocks.',
    userImpact:
      'First-time parents scanning on mobile or desktop experience rapid cognitive fatigue and struggle to separate essential next steps from supplementary background policies.',
    proposedSolution:
      'Introduce progressive disclosure: surface scannable 4-card overview summaries on the homepage with clear "Learn More" links and distill admission steps into four numbered, scannable stages.',
  },
  {
    id: 'UI-02',
    title: 'Fragmented & Lengthy Admission Procedure (Registration vs. Application Split)',
    category: 'Task Flow & Navigation',
    severity: 'High Impact',
    evidenceSource: 'Admission Dropdown & /admission/admission-procedure',
    problem:
      'The Admission dropdown exposes six separate destinations—Admission Procedure, Online Registration Process, Online Application Process, Fees Structure, Online Fee Payment, and Withdrawal Policy—separating "Registration" and "Application" into seemingly redundant processes.',
    userImpact:
      'Prospective parents do not immediately understand whether they should enquire first, register online, or fill out an application form, increasing hesitation and abandonment before contacting admissions.',
    proposedSolution:
      'Unify the parent journey into a transparent four-step linear sequence (Enquire → Counsel → Register → Assess) and consolidate sub-pages under a structured Admissions Hub with contextual tabs.',
  },
  {
    id: 'UI-03',
    title: 'Repeated Information Across Navigation & Homepage Bands',
    category: 'Content Strategy',
    severity: 'Medium Impact',
    evidenceSource: 'Primary Nav (Student Life, Pastoral Care, Internationalism) & Homepage',
    problem:
      'Core themes such as campus safety, pastoral care ("In Loco Parentis" across 6 boarding houses), and internationalism appear simultaneously as top-level navigation items and as repetitive full-width homepage sections with overlapping copy.',
    userImpact:
      'Navigation menus feel cluttered (7 top-level links) while homepage scrolling feels longer than necessary without delivering progressively deeper decision-making value.',
    proposedSolution:
      'Consolidate Student Life, Pastoral Care, and Campus Facilities under a unified "Boarding Life" pillar, reducing top-level navigation to 6 clear items while giving each homepage band a distinct job.',
  },
  {
    id: 'UI-04',
    title: 'Weak CTA Visibility & Competing Focal Anchors',
    category: 'Conversion Hierarchy',
    severity: 'High Impact',
    evidenceSource: 'Homepage Header & Hero Section',
    problem:
      'While a large photographic hero opens the homepage and an "Enquire Now" form appears down the page, the header lacks a high-contrast, persistently anchored primary action button, and equal visual weight across sections dilutes the primary admission conversion path.',
    userImpact:
      'High-intent parents ready to request a prospectus or schedule a campus interaction must hunt for the enquiry form or navigate multiple dropdown levels.',
    proposedSolution:
      'Anchor a single high-contrast Gold "Apply Now" CTA in the sticky header and pair the hero headline with a primary "Apply for Admission" action and secondary "Explore Campus" link.',
  },
  {
    id: 'UI-05',
    title: 'Under-Contextualized Enquiry Form Lacking Student & Grade Context',
    category: 'Form Usability',
    severity: 'High Impact',
    evidenceSource: 'Homepage Enquire Now Form',
    problem:
      'The existing homepage "Enquire Now" form collects only four generic inputs (Name, Email, Telephone, Submit), omitting the student’s name, target grade (Grades IV–XII), and preferred curriculum context (CBSE vs. Cambridge International).',
    userImpact:
      'Admissions counselors receive incomplete leads requiring basic qualification calls, while parents receive no reassurance that their daughter’s specific grade eligibility or board preference was captured.',
    proposedSolution:
      'Expand the form thoughtfully to 5 essential fields—Parent Name, Student Name, Grade Applying For (IV–XII), Phone Number, and Email—with inline validation, clear helper text, and an instant confirmation summary.',
  },
  {
    id: 'UI-06',
    title: 'Mobile Navigation Friction & Visual Hierarchy / Contrast Gaps',
    category: 'Responsive & Accessibility',
    severity: 'Medium Impact',
    evidenceSource: 'Multi-level Dropdowns & Text Overlays',
    problem:
      'Multi-item dropdowns (especially the 6-item Admission submenu) translate poorly to narrow 390px viewports, requiring nested accordion taps, while bright campus imagery beneath overlaid elements and small body links reduce scannability and WCAG AA contrast margins.',
    userImpact:
      'Parents browsing on smartphones face awkward menu expansion, small tap targets, and inconsistent reading rhythm before reaching admission fees or enquiry actions.',
    proposedSolution:
      'Design a 390px mobile-first layout with a 1-tap drawer, ≥44px touch targets, dark measured scrims over hero photography (≥4.5:1 contrast), and single-column stacked cards with generous spacing.',
  },
];

export const CONVERSION_JOURNEY = [
  {
    step: '01',
    stage: 'Homepage',
    currentFriction: 'Dense text blocks, 7-item nav, weak above-the-fold CTA',
    redesignAction: 'Authoritative hero headline + "Apply for Admission" primary CTA + quick trust pillars',
    metricGoal: 'Reduce bounce rate & orient parents in < 5 seconds',
  },
  {
    step: '02',
    stage: 'Admissions',
    currentFriction: '6 confusing dropdown links splitting Registration & Application',
    redesignAction: '1-click "Admissions" nav or "Apply Now" button scrolls/routes to unified Admissions Hub',
    metricGoal: 'Cut navigation clicks from 3–4 down to 1',
  },
  {
    step: '03',
    stage: 'Admission Information',
    currentFriction: 'Long unchunked rules, buried fee structure & document lists',
    redesignAction: '4-step visual roadmap + transparent fee snapshot (₹25k reg, ₹1L admission, ₹10.5–11L/yr) + CBSE/Cambridge toggle',
    metricGoal: 'Eliminate uncertainty around eligibility (Grades IV–XII) & costs',
  },
  {
    step: '04',
    stage: 'Enquiry Form',
    currentFriction: 'Generic 4-field form lacking student name & target grade',
    redesignAction: 'Context-rich 5-field form (Parent, Student, Grade IV–XII, Phone, Email) with real-time validation',
    metricGoal: 'Higher lead quality & faster counselor response time',
  },
  {
    step: '05',
    stage: 'Confirmation',
    currentFriction: 'Minimal feedback without clear next-step expectation',
    redesignAction: 'Instant confirmation screen with Reference ID, 24-hour callback SLA, & downloadable checklist summary',
    metricGoal: 'Build parent confidence & increase assessment attendance',
  },
];

export const DESIGN_DECISIONS = [
  {
    id: 'DD-01',
    decision: 'Deep Heritage Navy (#0F2342) + Warm Gold (#C4963E) on Warm Alabaster (#FAF8F4)',
    linkedIssues: ['UI-04', 'UI-06'],
    rationale:
      'Parents evaluating a residential school costing ~₹11L/year seek institutional permanence, safety, and academic prestige. Deep Navy communicates authority and trust while retaining 14.3:1 contrast on Warm Alabaster. Warm Gold is reserved strictly for the 10% accent budget—primary CTAs and step markers—eliminating visual competition.',
  },
  {
    id: 'DD-02',
    decision: 'Consolidating 7 Top-Level Menu Items & 6 Dropdowns into 6 Single-Level Anchors',
    linkedIssues: ['UI-02', 'UI-03'],
    rationale:
      'Merging Student Life, Pastoral Care, and Campus Facilities into "Boarding Life", and unifying scattered admission links into one clear "Admissions" destination, cuts cognitive load and eliminates the confusing Registration vs. Application split observed on the live site.',
  },
  {
    id: 'DD-03',
    decision: 'Sticky Header "Apply Now" Button & Focused Hero Dual-CTA Hierarchy',
    linkedIssues: ['UI-04'],
    rationale:
      'Placing one unmistakable high-contrast "Apply Now" button in the top bar ensures conversion is never more than one click away regardless of scroll depth. Pairing "Apply for Admission" (Primary Solid) with "Explore Campus" (Secondary Outline) establishes a single focal anchor.',
  },
  {
    id: 'DD-04',
    decision: 'Numbered 4-Step Admission Roadmap Replacing Long Prose Rules',
    linkedIssues: ['UI-01', 'UI-02'],
    rationale:
      'Converting paragraphs of registration conditions and assessment requirements into four sequential cards (01. Submit Enquiry → 02. Connect with Admissions Team → 03. Complete Registration → 04. Assessment & Interaction) lowers perceived effort and clarifies expectations immediately.',
  },
  {
    id: 'DD-05',
    decision: 'Purposeful 5-Field Enquiry Form with Student Grade Selector & Instant Receipt',
    linkedIssues: ['UI-05'],
    rationale:
      'Adding Student Name and Grade Applying For (IV–XII) keeps the form lightweight (< 45 seconds to complete) while providing admissions counselors actionable context and showing parents that the school tailors onboarding by age group (Junior vs. Senior Boarding Houses).',
  },
  {
    id: 'DD-06',
    decision: '8pt Spatial Grid, Generous Whitespace & Editorial Type Pairing',
    linkedIssues: ['UI-01', 'UI-06'],
    rationale:
      'Pairing Playfair Display for institutional headings with Plus Jakarta Sans for body copy (16px, 1.65 line-height, max 65ch measure) gives dense boarding school policies breathing room, replacing crowded multi-column blocks with scannable rhythm.',
  },
  {
    id: 'DD-07',
    decision: 'Mobile-First 390px Stack with ≥44px Touch Targets & ≤15% Sticky Bar Budget',
    linkedIssues: ['UI-06'],
    rationale:
      'On mobile, multi-level hover dropdowns fail completely. A clean single-tier slide-out drawer, vertically stacked process cards, full-width thumb-friendly form inputs (48px height), and a compact 60px top bar preserve viewport space for campus photography and enquiry actions.',
  },
];

export const COLOR_TOKENS = [
  {
    name: 'Heritage Navy',
    hex: '#0F2342',
    role: 'Primary Brand & Headings (30% Structural)',
    contrastOnPaper: '14.3 : 1 (WCAG AAA)',
    usage: 'Primary typography, footer, dark editorial bands, outline button text',
  },
  {
    name: 'Warm Alabaster',
    hex: '#FAF8F4',
    role: 'Primary Canvas (60% Dominant Neutral)',
    contrastOnNavy: '14.3 : 1 (WCAG AAA)',
    usage: 'Page background, breathable whitespace between sections',
  },
  {
    name: 'Limestone Surface',
    hex: '#F2EFE8',
    role: 'Secondary Surface (30% Structural)',
    contrastOnNavy: '13.2 : 1 (WCAG AAA)',
    usage: 'Quick info bands, alternating facility sections, wireframe grids',
  },
  {
    name: 'Crest Gold',
    hex: '#C4963E',
    role: 'Primary Accent (10% Action Budget)',
    contrastOnNavy: '6.2 : 1 (WCAG AA Large / UI)',
    usage: 'Apply Now CTA background (paired with #09162B text = 7.1:1), step numbers',
  },
  {
    name: 'Pure Ivory White',
    hex: '#FFFFFF',
    role: 'Elevated Card Surface',
    contrastOnNavy: '15.2 : 1 (WCAG AAA)',
    usage: 'Form inputs, process step cards, testimonial cards',
  },
  {
    name: 'Slate Ink',
    hex: '#475569',
    role: 'Secondary Body & Metadata',
    contrastOnPaper: '7.1 : 1 (WCAG AAA)',
    usage: 'Supporting descriptions, captions, helper text',
  },
];
