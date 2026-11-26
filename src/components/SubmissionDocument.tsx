import React, { useState } from 'react';
import { ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';
import { VERIFIED_URLS, USABILITY_ISSUES, CONVERSION_JOURNEY } from '../data/uxReportData';
import { EcoleWireframeDesktop } from './EcoleWireframeDesktop';
import { EcoleWireframeMobile } from './EcoleWireframeMobile';
import { AdmissionArtboards } from './AdmissionArtboards';
import { DesignSpecsSection } from './DesignSpecsSection';

interface SubmissionDocumentProps {
  onJumpTab?: (tab: 'submission' | 'audit' | 'desktop' | 'mobile-enquiry' | 'specs') => void;
}

const CHAPTERS = [
  { id: 'sec-01', num: '01', title: 'Cover Page' },
  { id: 'sec-02', num: '02', title: 'Project Overview' },
  { id: 'sec-03', num: '03', title: 'Website Selection & Reasoning' },
  { id: 'sec-04', num: '04', title: 'First Impression Analysis' },
  { id: 'sec-05', num: '05', title: 'Navigation Analysis' },
  { id: 'sec-06', num: '06', title: 'Usability Issues & Evidence' },
  { id: 'sec-07', num: '07', title: 'Recommended Improvements' },
  { id: 'sec-08', num: '08', title: 'Redesigned Desktop Wireframe' },
  { id: 'sec-09', num: '09', title: 'Redesigned Mobile Wireframe' },
  { id: 'sec-10', num: '10', title: 'Admission Enquiry & Process' },
  { id: 'sec-11', num: '11', title: 'Design Decisions & Specs' },
  { id: 'sec-12', num: '12', title: 'Conclusion' },
];

export const SubmissionDocument: React.FC<SubmissionDocumentProps> = ({ onJumpTab }) => {
  const [issueFilter, setIssueFilter] = useState<'ALL' | 'High Impact' | 'Medium Impact'>('ALL');

  const filteredIssues = USABILITY_ISSUES.filter((issue) =>
    issueFilter === 'ALL' ? true : issue.severity === issueFilter
  );

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 lg:py-12 grid xl:grid-cols-12 gap-10 items-start">
      {/* Left Chapter Index Rail (Desktop) */}
      <aside className="hidden xl:block xl:col-span-3 sticky top-24 border-r border-stone-200 pr-6 no-print">
        <p className="text-xs font-mono uppercase tracking-wider text-[#A37828] mb-4">
          Submission Contents
        </p>
        <nav className="space-y-1">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className="w-full text-left py-1.5 px-2 rounded-md text-xs text-slate-600 hover:text-[#0F2342] hover:bg-[#F2EFE8] transition-colors flex items-baseline gap-2.5 cursor-pointer"
            >
              <span className="font-mono text-[11px] text-[#A37828] shrink-0">{ch.num}</span>
              <span className="truncate">{ch.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main 12-Section Document Flow */}
      <main className="xl:col-span-9 space-y-16">
        {/* 01. COVER PAGE */}
        <section
          id="sec-01"
          className="rounded-2xl bg-[#0F2342] text-white p-8 sm:p-12 lg:p-14 border border-[#09162B]"
        >
          <div className="space-y-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#D8B268]">
              <span>ECOLEEDUADS</span>
              <span aria-hidden="true">·</span>
              <span>UI/UX DESIGN INTERNSHIP ASSIGNMENT</span>
              <span aria-hidden="true">·</span>
              <span>NOVEMBER 2026</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15]">
              UX Research, Admission Funnel Audit &amp; Responsive Redesign for Ecole Globale International Girls’ School
            </h1>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              An evidence-led usability evaluation of the official Dehradun boarding school website (ecoleglobale.com) paired with redesigned desktop, mobile, and admission conversion wireframes.
            </p>

            <dl className="pt-6 border-t border-white/15 grid sm:grid-cols-3 gap-6 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-wider text-white/55">Agency / Program</dt>
                <dd className="mt-1 font-medium text-white">Ecoleeduads UI/UX Design Internship</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-white/55">Client Institution</dt>
                <dd className="mt-1 font-medium text-white">Ecole Globale, Dehradun (Grades IV–XII)</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-wider text-white/55">Deliverables</dt>
                <dd className="mt-1 font-medium text-white">Audit · Wireframes · Enquiry Flow · Specs</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 02. PROJECT OVERVIEW */}
        <section id="sec-02" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              02. Project Overview
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Scope, Methodology &amp; Parent Conversion Mandate
            </h2>
          </div>

          <p className="text-base text-slate-700 leading-relaxed max-w-prose">
            Prospective families evaluating a premium residential school commit both significant emotional trust and annual tuition investment (~₹10.5–11 Lakhs per year). For Ecoleeduads’ education-sector client, Ecole Globale International Girls’ School in Dehradun, the official website serves as the primary digital counselor for parents across India and abroad.
          </p>
          <p className="text-base text-slate-700 leading-relaxed max-w-prose">
            This assignment inspects the live digital experience from a first-time parent’s perspective, documents verified usability and information-architecture bottlenecks, and translates those findings into an accessible, conversion-focused redesign across desktop, mobile, and admission enquiry touchpoints.
          </p>

          <div className="pt-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Verified Primary Research URLs
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {VERIFIED_URLS.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-white border border-stone-200 hover:border-[#C4963E] transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F2342]">{item.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#A37828] shrink-0" />
                    </div>
                    <p className="mt-1 text-[11px] font-mono text-slate-500 break-all">{item.url}</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.scope}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 03. WEBSITE SELECTION AND REASONING */}
        <section id="sec-03" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              03. Website Selection &amp; Reasoning
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Why Ecole Globale Is a High-Value UX Case Study
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'High-Consideration Decision',
                body: 'Choosing an all-girls boarding school (Grades IV–XII) in the Doon Valley involves multi-stakeholder evaluation of safety, pastoral care ("In Loco Parentis"), dual curricula (CBSE & Cambridge), and fee transparency.',
              },
              {
                title: 'Strong Substance, Dense Delivery',
                body: 'Ecole Globale possesses compelling institutional strengths—a 40-acre campus, 6 dedicated boarding houses (~65 students each), 24/7 infirmary, and strong leadership—yet dense copy and fragmented admission links obscure clarity.',
              },
              {
                title: 'Direct Lead-Generation Impact',
                body: 'Small friction points in dropdown complexity and the homepage enquiry form directly limit qualified admission leads. Streamlining the path from discovery to enquiry yields immediate conversion gains.',
              },
            ].map((card) => (
              <div key={card.title} className="p-6 rounded-xl bg-white border border-stone-200 space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#0F2342]">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04. FIRST IMPRESSION ANALYSIS */}
        <section id="sec-04" className="space-y-6 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              04. First Impression Analysis (Part 2A)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Evaluating Trust, Brand Identity &amp; Initial Clarity
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                criterion: 'Visual Appeal',
                verdict: 'Moderate-Strong Photography, Dated Layout Rhythm',
                detail:
                  'The large image-based hero immediately showcases the Doon Valley setting, yet subsequent content bands lack cohesive spacing and modern editorial restraint.',
              },
              {
                criterion: 'Brand Identity',
                verdict: 'Recognizable Academic Prestige',
                detail:
                  'Institutional colors and boarding school ethos are authentic, though repeated section styles dilute the premium feel parents expect at a ₹10.5–11L/yr fee tier.',
              },
              {
                criterion: 'Information Hierarchy',
                verdict: 'Flat & Over-Saturated',
                detail:
                  'School overview, leadership, safety, academics, facilities, pastoral care, internationalism, and testimonials compete at similar visual weights.',
              },
              {
                criterion: 'Admission Info Visibility',
                verdict: 'Requires Multi-Step Hunting',
                detail:
                  'Key facts—Grades IV–XII eligibility, CBSE/Cambridge tracks, ₹25,000 registration fee, and English/Science/Math test subjects—are buried inside subpages.',
              },
              {
                criterion: 'Accessibility of Contact Details',
                verdict: 'Available, Not Action-Anchored',
                detail:
                  'Real phone (+91-9557291888 / 0135-3985400), email (ecoleglobale@gmail.com), and Horawalla Dehradun address exist, yet are not paired cleanly with sticky conversion cues.',
              },
              {
                criterion: 'Parent Trust & Credibility',
                verdict: 'High Content Depth, Moderate UX Polish',
                detail:
                  'Detailed pastoral care policies, clear withdrawal terms (90-day notice), and real parent voices build credibility once found, but UX friction slows discovery.',
              },
            ].map((item) => (
              <div key={item.criterion} className="p-5 rounded-xl bg-white border border-stone-200 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">{item.criterion}</p>
                <h3 className="font-serif text-base font-semibold text-[#0F2342]">{item.verdict}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 05. NAVIGATION ANALYSIS */}
        <section id="sec-05" className="space-y-6 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              05. Navigation Analysis (Part 2B)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Menu Architecture, Dropdown Complexity &amp; Step Count
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Existing Navigation Audit */}
            <div className="p-6 rounded-xl bg-white border border-stone-200 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h3 className="font-serif text-lg font-semibold text-[#0F2342]">
                  Current Navigation Structure (ecoleglobale.com)
                </h3>
                <span className="text-xs font-mono text-red-700">High Friction</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>
                  <strong className="text-[#0F2342]">7 Top-Level Items:</strong> About Us, Admission, Academics, Internationalism, Student Life, Pastoral Care, Career.
                </li>
                <li>
                  <strong className="text-[#0F2342]">6-Item Admission Dropdown:</strong> Admission Procedure, Online Registration Process, Online Application Process, Fees Structure, Online Fee Payment, Withdrawal Policy.
                </li>
                <li>
                  <strong className="text-[#0F2342]">Key Finding:</strong> Splitting “Online Registration Process” and “Online Application Process” forces parents to guess sequence order before reading the procedure page.
                </li>
                <li>
                  <strong className="text-[#0F2342]">Steps to Reach Enquiry:</strong> 2–4 interactions (scroll past long sections or open Admission dropdown → read procedure → locate enquiry).
                </li>
                <li>
                  <strong className="text-[#0F2342]">Mobile Consideration:</strong> Nested hover menus collapse into multi-tap accordions on 390px screens, pushing core actions off-screen.
                </li>
              </ul>
            </div>

            {/* Redesigned Navigation Model */}
            <div className="p-6 rounded-xl bg-[#0F2342] text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <h3 className="font-serif text-lg font-semibold">
                  Redesigned Information Architecture
                </h3>
                <span className="text-xs font-mono text-[#D8B268]">1-Click Conversion</span>
              </div>
              <ul className="space-y-2 text-xs text-white/85">
                <li>
                  <strong className="text-[#D8B268]">6 Clean Anchors + 1 CTA:</strong> Home, About, Academics, Boarding Life, Admissions, Contact + prominent “Apply Now” button.
                </li>
                <li>
                  <strong className="text-[#D8B268]">Thematic Consolidation:</strong> Student Life, Pastoral Care, and Facilities merge into “Boarding Life”; Career moves cleanly to the footer.
                </li>
                <li>
                  <strong className="text-[#D8B268]">Unified Admissions Hub:</strong> Combines 4-step process, fee snapshot, registration checklist, and withdrawal policy summary in one flow.
                </li>
                <li>
                  <strong className="text-[#D8B268]">Steps to Reach Enquiry:</strong> Strictly 1 click from any viewport via sticky “Apply Now” or hero “Apply for Admission”.
                </li>
                <li>
                  <strong className="text-[#D8B268]">Mobile Drawer:</strong> Flat single-level menu with ≥44px touch targets and zero nested sub-accordions.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 06. USABILITY ISSUES AND EVIDENCE */}
        <section id="sec-06" className="space-y-6 border-b border-stone-200 pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
                06. Usability Issues &amp; Evidence (Part 2C)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Six Verified UX Problems &amp; Proposed Fixes
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-lg bg-[#F2EFE8] border border-stone-200 self-start">
              {(['ALL', 'High Impact', 'Medium Impact'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setIssueFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    issueFilter === lvl
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-600 hover:text-[#0F2342]'
                  }`}
                >
                  {lvl === 'ALL' ? `All (${USABILITY_ISSUES.length})` : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {filteredIssues.map((issue) => (
              <article
                key={issue.id}
                className="p-6 rounded-xl bg-white border border-stone-200 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#A37828]">{issue.id}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-600">{issue.category}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500">Observed on: {issue.evidenceSource}</span>
                  </div>
                  <span
                    className={`text-xs font-mono font-medium ${
                      issue.severity === 'High Impact' ? 'text-red-700' : 'text-amber-800'
                    }`}
                  >
                    {issue.severity}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#0F2342]">{issue.title}</h3>

                <div className="grid md:grid-cols-3 gap-5 pt-1 text-sm">
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500">Problem</p>
                    <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">{issue.problem}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500">User Impact</p>
                    <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">{issue.userImpact}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">Proposed Solution</p>
                    <p className="text-[#0F2342] font-medium leading-relaxed text-xs sm:text-sm">
                      {issue.proposedSolution}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 07. RECOMMENDED IMPROVEMENTS & CONVERSION STRATEGY */}
        <section id="sec-07" className="space-y-6 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              07. Recommended Improvements (Part 2D)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Friction-Free Parent Conversion Journey
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Homepage → Admissions → Admission Information → Enquiry Form → Confirmation
            </p>
          </div>

          <div className="grid sm:grid-cols-5 gap-3">
            {CONVERSION_JOURNEY.map((stage) => (
              <div
                key={stage.step}
                className="p-4 rounded-xl bg-white border border-stone-200 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs font-semibold text-[#A37828]">STAGE {stage.step}</span>
                  <h3 className="font-serif text-base font-semibold text-[#0F2342]">{stage.stage}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700">Before:</strong> {stage.currentFriction}
                  </p>
                  <p className="text-xs text-[#0F2342] leading-relaxed">
                    <strong className="text-[#A37828]">After:</strong> {stage.redesignAction}
                  </p>
                </div>
                <p className="pt-2 border-t border-stone-100 text-[11px] font-mono text-slate-600">
                  {stage.metricGoal}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 08. REDESIGNED DESKTOP WIREFRAME */}
        <section id="sec-08" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
                08. Redesigned Desktop Wireframe (Part 3 &amp; 4)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Interactive 10-Section Homepage Prototype (1440px)
              </h2>
            </div>
            {onJumpTab && (
              <button
                type="button"
                onClick={() => onJumpTab('desktop')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2342] hover:text-[#A37828] cursor-pointer no-print"
              >
                <span>Open Full-Width Desktop Canvas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <EcoleWireframeDesktop
            onOpenEnquiryPage={onJumpTab ? () => onJumpTab('mobile-enquiry') : undefined}
          />
        </section>

        {/* 09. REDESIGNED MOBILE WIREFRAME */}
        <section id="sec-09" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              09. Redesigned Mobile Wireframe (Part 4)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              390px Mobile Viewport &amp; Drawer Architecture
            </h2>
          </div>
          <EcoleWireframeMobile />
        </section>

        {/* 10. ADMISSION ENQUIRY PAGE & PROCESS SECTION */}
        <section id="sec-10" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              10. Admission Enquiry Page &amp; Process Section (Part 4)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Dedicated Conversion Page &amp; Four-Step Process Artboards
            </h2>
          </div>
          <AdmissionArtboards />
        </section>

        {/* 11. DESIGN DECISIONS & FIGMA SPECIFICATIONS */}
        <section id="sec-11" className="space-y-5 border-b border-stone-200 pb-12">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              11. Design Decisions &amp; Specifications (Part 4 &amp; 5)
            </p>
          </div>
          <DesignSpecsSection />
        </section>

        {/* 12. CONCLUSION */}
        <section id="sec-12" className="rounded-2xl bg-[#F2EFE8] border border-stone-200 p-8 sm:p-10 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              12. Conclusion
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
              Summary of Measurable UX Improvements
            </h2>
          </div>

          <p className="text-base text-slate-700 leading-relaxed max-w-prose">
            By pairing genuine audit evidence from <span className="font-mono text-xs">ecoleglobale.com</span> with disciplined information architecture, this redesign transforms Ecole Globale’s digital presence from an overwhelming brochure into an empathetic, parent-centered admissions experience—preserving its heritage as a premier Dehradun girls’ boarding school while removing every barrier between initial curiosity and confirmed enquiry.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            {[
              'Navigation simplified from 7 items & 6 nested admission links to 6 clear anchors + 1 sticky Apply Now CTA',
              'Admission procedure unified into 4 transparent steps with upfront fee & document clarity',
              'Enquiry form enriched with Student Name & Grade (IV–XII) selector plus instant confirmation receipt',
            ].map((outcome) => (
              <div key={outcome} className="p-4 rounded-xl bg-white border border-stone-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#A37828] shrink-0 mt-0.5" />
                <p className="text-xs text-[#0F2342] leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
