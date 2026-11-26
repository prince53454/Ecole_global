import React, { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';
import { SubmissionDocument } from './components/SubmissionDocument';
import { EcoleWireframeDesktop } from './components/EcoleWireframeDesktop';
import { EcoleWireframeMobile } from './components/EcoleWireframeMobile';
import { AdmissionArtboards } from './components/AdmissionArtboards';
import { DesignSpecsSection } from './components/DesignSpecsSection';
import { USABILITY_ISSUES, CONVERSION_JOURNEY, VERIFIED_URLS } from './data/uxReportData';

type ViewTab = 'submission' | 'audit' | 'desktop' | 'mobile-enquiry' | 'specs';

const NAV_TABS: { id: ViewTab; label: string }[] = [
  { id: 'submission', label: 'Submission' },
  { id: 'audit', label: 'UX Audit' },
  { id: 'desktop', label: 'Desktop Wireframe' },
  { id: 'mobile-enquiry', label: 'Mobile & Enquiry' },
  { id: 'specs', label: 'Design Specs' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('submission');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab]);

  const handleTabChange = (tab: ViewTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141A24]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200 no-print">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleTabChange('submission')}
            className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#0F2342] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ecoleeduads · UX Case Study
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Primary sections">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-[#0F2342] border-[#C4963E] font-semibold'
                    : 'border-transparent hover:text-[#0F2342]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2342] text-white hover:bg-[#17335E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#D8B268]" />
              <span>Print Report</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip (below md) */}
        <div className="md:hidden border-t border-stone-100 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0F2342] text-white'
                  : 'bg-[#F2EFE8] text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Hairline Scroll Progress Bar */}
        <div className="h-[2px] w-full bg-stone-100">
          <div
            className="h-full bg-[#C4963E] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Main Active Workspace */}
      <div className="flex-1">
        {activeTab === 'submission' && <SubmissionDocument onJumpTab={handleTabChange} />}

        {activeTab === 'audit' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 space-y-12">
            <div className="space-y-2 border-b border-stone-200 pb-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
                Part 1 &amp; 2 · Website Research &amp; Usability Audit
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2342]">
                Ecole Globale UX Audit &amp; Conversion Strategy
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Evidence-backed evaluation of ecoleglobale.com covering first impression, navigation friction, six usability issues, and the improved 5-stage admission journey.
              </p>
            </div>

            {/* Verified URLs */}
            <div className="grid md:grid-cols-3 gap-4">
              {VERIFIED_URLS.map((u) => (
                <a
                  key={u.url}
                  href={u.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-white border border-stone-200 hover:border-[#C4963E] transition-colors space-y-1.5"
                >
                  <p className="text-xs font-semibold text-[#0F2342]">{u.label}</p>
                  <p className="text-[11px] font-mono text-[#A37828] break-all">{u.url}</p>
                  <p className="text-xs text-slate-600">{u.scope}</p>
                </a>
              ))}
            </div>

            {/* Issues List */}
            <div className="space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#0F2342]">
                Identified Usability Issues (Problem → Impact → Solution)
              </h2>
              {USABILITY_ISSUES.map((issue) => (
                <article key={issue.id} className="p-6 rounded-xl bg-white border border-stone-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#A37828] font-semibold">
                      {issue.id} · {issue.category}
                    </span>
                    <span className="text-slate-500">{issue.evidenceSource}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F2342]">{issue.title}</h3>
                  <div className="grid md:grid-cols-3 gap-5 pt-2 text-sm">
                    <div>
                      <p className="text-xs font-mono uppercase text-slate-500 mb-1">Problem</p>
                      <p className="text-xs text-slate-700 leading-relaxed">{issue.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-slate-500 mb-1">User Impact</p>
                      <p className="text-xs text-slate-700 leading-relaxed">{issue.userImpact}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase text-[#A37828] mb-1">Proposed Solution</p>
                      <p className="text-xs font-medium text-[#0F2342] leading-relaxed">{issue.proposedSolution}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Conversion Journey */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#0F2342]">
                Redesigned Conversion Funnel
              </h2>
              <div className="grid sm:grid-cols-5 gap-3">
                {CONVERSION_JOURNEY.map((stage) => (
                  <div key={stage.step} className="p-4 rounded-xl bg-white border border-stone-200 space-y-2">
                    <span className="font-mono text-xs text-[#A37828]">STAGE {stage.step}</span>
                    <h3 className="font-serif text-base font-semibold text-[#0F2342]">{stage.stage}</h3>
                    <p className="text-xs text-slate-600">{stage.redesignAction}</p>
                    <p className="pt-2 border-t border-stone-100 text-[11px] font-mono text-slate-500">
                      {stage.metricGoal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'desktop' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
                Part 3 &amp; 4 · Interactive Desktop Wireframe
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Ecole Globale Redesigned Homepage (1440px)
              </h1>
            </div>
            <EcoleWireframeDesktop onOpenEnquiryPage={() => handleTabChange('mobile-enquiry')} />
          </div>
        )}

        {activeTab === 'mobile-enquiry' && (
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 space-y-12">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
                Part 4 · Mobile &amp; Admission Conversion Artboards
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Mobile Homepage (390px), Admission Process &amp; Enquiry Page
              </h1>
            </div>
            <EcoleWireframeMobile />
            <AdmissionArtboards />
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
            <DesignSpecsSection />
          </div>
        )}
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 px-4 sm:px-8 text-xs text-slate-500 no-print">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Ecoleeduads UI/UX Design Internship Assignment · Client: Ecole Globale International Girls’ School, Dehradun</span>
          <span className="font-mono">Verified URL: ecoleglobale.com</span>
        </div>
      </footer>
    </div>
  );
}
