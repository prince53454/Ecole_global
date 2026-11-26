import React, { useState, useRef } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, MapPin, Phone, Mail, ShieldCheck, BookOpen, Home, Sparkles } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/uxReportData';
import { ResilientImage } from './ResilientImage';
import { EnquiryFormWidget } from './EnquiryFormWidget';

interface EcoleWireframeDesktopProps {
  onOpenEnquiryPage?: () => void;
}

export const EcoleWireframeDesktop: React.FC<EcoleWireframeDesktopProps> = ({ onOpenEnquiryPage }) => {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [showAboutDetail, setShowAboutDetail] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');

  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBlock = (id: string, label: string) => {
    setActiveNav(label);
    const el = containerRef.current?.querySelector(`#${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="rounded-xl border border-stone-300 bg-white overflow-hidden">
      {/* Artboard Inspector Bar */}
      <div className="bg-[#0F2342] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#D8B268] font-medium">ARTBOARD 01</span>
          <span aria-hidden="true" className="text-white/30">·</span>
          <span>Desktop Homepage Redesign (1440px Grid · 12 Columns)</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-white/10 border border-white/15">
            <button
              type="button"
              onClick={() => setBlueprintMode(false)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                !blueprintMode ? 'bg-[#C4963E] text-[#09162B]' : 'text-white/80 hover:text-white'
              }`}
            >
              Visual Design (Hi-Fi)
            </button>
            <button
              type="button"
              onClick={() => setBlueprintMode(true)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                blueprintMode ? 'bg-[#C4963E] text-[#09162B]' : 'text-white/80 hover:text-white'
              }`}
            >
              Wireframe Blueprint
            </button>
          </div>
          {onOpenEnquiryPage && (
            <button
              type="button"
              onClick={onOpenEnquiryPage}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Inspect Enquiry Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Simulated 1440px Desktop Viewport Canvas */}
      <div
        ref={containerRef}
        className={`w-full transition-colors ${blueprintMode ? 'bg-[#F8FAFC]' : 'bg-[#FAF8F4]'}`}
      >
        {/* 1. HEADER */}
        <header
          id="wf-top"
          className={`sticky top-0 z-20 px-6 lg:px-10 py-4 border-b transition-colors ${
            blueprintMode
              ? 'bg-white border-dashed border-[#64748B]'
              : 'bg-white/95 backdrop-blur-sm border-stone-200'
          }`}
        >
          {blueprintMode && (
            <div className="mb-2 text-[10px] font-mono text-slate-500 flex justify-between">
              <span>SECTION 01 · STICKY HEADER (72px HEIGHT · 6 NAV LINKS + 1 PRIMARY CTA)</span>
              <span>SOLVES UI-02, UI-03, UI-04</span>
            </div>
          )}
          <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => scrollToBlock('wf-top', 'Home')}
              className="font-serif text-lg lg:text-xl font-bold tracking-tight text-[#0F2342] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ecole Globale
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
              {[
                { label: 'Home', target: 'wf-hero' },
                { label: 'About', target: 'wf-about' },
                { label: 'Academics', target: 'wf-why' },
                { label: 'Boarding Life', target: 'wf-facilities' },
                { label: 'Admissions', target: 'wf-admissions' },
                { label: 'Contact', target: 'wf-contact' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToBlock(item.target, item.label)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                    activeNav === item.label
                      ? 'text-[#0F2342] border-[#C4963E]'
                      : 'border-transparent hover:text-[#0F2342]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => scrollToBlock('wf-enquiry', 'Admissions')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                blueprintMode
                  ? 'bg-[#0F2342] text-white border border-[#0F2342]'
                  : 'bg-[#C4963E] text-[#09162B] hover:bg-[#D8B268]'
              }`}
            >
              Apply Now
            </button>
          </div>
        </header>

        {/* 2. HERO SECTION */}
        <section id="wf-hero" className="relative overflow-hidden border-b border-stone-200">
          {blueprintMode ? (
            <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-14 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 02 · HERO BANNER · SINGLE DOMINANT FOCAL ANCHOR
                </p>
                <div className="p-4 border-2 border-dashed border-[#64748B] bg-white rounded-lg space-y-3">
                  <p className="text-xs font-mono text-[#A37828]">KICKER: DEHRADUN · GRADES IV–XII · CBSE &amp; CAMBRIDGE</p>
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#0F2342] leading-tight">
                    Where Young Women Lead with Confidence and Global Perspective
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A 40-acre all-girls international residential campus in the Doon Valley fostering academic distinction, pastoral care, and independent character.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToBlock('wf-enquiry', 'Admissions')}
                    className="px-6 py-3 text-sm font-semibold rounded-lg bg-[#0F2342] text-white cursor-pointer"
                  >
                    Apply for Admission
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToBlock('wf-facilities', 'Boarding Life')}
                    className="px-6 py-3 text-sm font-semibold rounded-lg border border-[#0F2342] text-[#0F2342] bg-white cursor-pointer"
                  >
                    Explore Campus
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <ResilientImage
                  src={GENERATED_IMAGES.heroCampus}
                  alt="Ecole Globale Doon Valley campus grounds"
                  blueprintMode={true}
                  blueprintLabel="Hero Campus Photography (Doon Valley)"
                  aspectLabel="16:9"
                  className="w-full aspect-video rounded-lg"
                />
              </div>
            </div>
          ) : (
            <div className="relative min-h-[500px] lg:min-h-[560px] flex items-center">
              <ResilientImage
                src={GENERATED_IMAGES.heroCampus}
                alt="Ecole Globale International Girls' School campus in the lush Doon Valley foothills"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#09162B]/90 via-[#09162B]/70 to-[#09162B]/25"
                aria-hidden="true"
              />
              <div className="relative z-10 max-w-[1200px] mx-auto w-full px-6 lg:px-10 py-16 lg:py-24">
                <div className="max-w-2xl space-y-5 text-white">
                  <p className="text-xs font-medium tracking-widest uppercase text-[#D8B268]">
                    Dehradun, India · Girls’ Residential School · Grades IV to XII
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15]">
                    Where Young Women Lead with Confidence and Global Perspective
                  </h2>
                  <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                    Nestled across 40 serene acres in the Doon Valley, Ecole Globale pairs CBSE and Cambridge International pathways with nurturing pastoral care.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToBlock('wf-enquiry', 'Admissions')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#C4963E] text-[#09162B] hover:bg-[#D8B268] transition-colors cursor-pointer"
                    >
                      <span>Apply for Admission</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToBlock('wf-facilities', 'Boarding Life')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg border border-white/40 text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Explore Campus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 3. QUICK INFORMATION */}
        <section
          id="wf-quick"
          className={`px-6 lg:px-10 py-10 border-b ${
            blueprintMode ? 'bg-white border-dashed border-[#64748B]' : 'bg-[#F2EFE8] border-stone-200'
          }`}
        >
          <div className="max-w-[1200px] mx-auto">
            {blueprintMode && (
              <p className="text-[11px] font-mono text-slate-500 mb-4">
                SECTION 03 · QUICK INFORMATION BAR (4-COLUMN VALUE PROPOSITION STRIP)
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: BookOpen,
                  title: 'Academic Excellence',
                  desc: 'Dual affiliation with CBSE and Cambridge International (IGCSE & A-Levels).',
                },
                {
                  icon: Home,
                  title: 'Boarding Facilities',
                  desc: 'Six purpose-built residential houses (~65 students per house) across 40 acres.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Student Wellbeing',
                  desc: '“In Loco Parentis” pastoral model with housemothers, counselors, and 24/7 infirmary.',
                },
                {
                  icon: Sparkles,
                  title: 'Holistic Development',
                  desc: 'Sports, performing arts, leadership clubs, and global exchange initiatives.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`p-5 rounded-lg border ${
                    blueprintMode
                      ? 'border-dashed border-slate-400 bg-[#F8FAFC]'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <item.icon className="w-5 h-5 text-[#A37828] mb-3" />
                  <h3 className="font-serif text-base font-semibold text-[#0F2342]">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ABOUT THE SCHOOL */}
        <section id="wf-about" className="px-6 lg:px-10 py-16 border-b border-stone-200">
          <div className="max-w-[1200px] mx-auto grid lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              {blueprintMode && (
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 04 · ABOUT THE SCHOOL (PROGRESSIVE DISCLOSURE PATTERN · SOLVES UI-01)
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                About Ecole Globale
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] leading-snug">
                A Nurturing Residential Sanctuary Built Exclusively for Girls
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Located in Village Horawalla in the verdant Doon Valley, Ecole Globale International Girls’ School prepares students from Grades IV through XII for leading global universities without sacrificing warmth, culture, or personal mentorship.
              </p>

              {showAboutDetail && (
                <div className="p-4 rounded-lg bg-[#F2EFE8] border border-stone-200 text-xs sm:text-sm text-[#0F2342] space-y-1.5">
                  <p>
                    <strong>Curricula:</strong> Central Board of Secondary Education (CBSE) &amp; Cambridge Assessment International Education (CAIE).
                  </p>
                  <p>
                    <strong>Streams (Grades XI–XII):</strong> Science, Commerce, and Humanities with personalized faculty mentoring.
                  </p>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowAboutDetail((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-[#0F2342] text-[#0F2342] hover:bg-[#0F2342] hover:text-white transition-colors cursor-pointer"
                >
                  <span>{showAboutDetail ? 'Show Less' : 'Learn More'}</span>
                  {showAboutDetail ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={GENERATED_IMAGES.academicsLibrary}
                alt="Ecole Globale students collaborating in the sunlit school library"
                blueprintMode={blueprintMode}
                blueprintLabel="Academic & Library Photography"
                aspectLabel="4:3"
                className="w-full h-full min-h-[280px] object-cover rounded-xl border border-stone-200"
              />
            </div>
          </div>
        </section>

        {/* 5. WHY CHOOSE ECOLE GLOBALE? */}
        <section
          id="wf-why"
          className={`px-6 lg:px-10 py-16 border-b border-stone-200 ${
            blueprintMode ? 'bg-white' : 'bg-[#0F2342] text-white'
          }`}
        >
          <div className="max-w-[1200px] mx-auto space-y-8">
            <div className="max-w-2xl space-y-2">
              {blueprintMode && (
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 05 · WHY CHOOSE ECOLE GLOBALE (4 DISTILLED PILLARS · REPLACES REPEATED BANDS)
                </p>
              )}
              <p className={`text-xs font-semibold uppercase tracking-widest ${blueprintMode ? 'text-[#A37828]' : 'text-[#D8B268]'}`}>
                The Ecole Advantage
              </p>
              <h2 className={`font-serif text-2xl sm:text-3xl font-semibold ${blueprintMode ? 'text-[#0F2342]' : 'text-white'}`}>
                Why Families Trust Ecole Globale
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '01',
                  title: 'Safety & Wellbeing',
                  text: 'Round-the-clock pastoral team, secure gated campus, female housemothers, and an on-campus staffed infirmary.',
                },
                {
                  num: '02',
                  title: 'Experienced Educators',
                  text: 'Low student-to-faculty ratio enabling individualized academic mentoring and continuous formative feedback.',
                },
                {
                  num: '03',
                  title: 'Residential Experience',
                  text: 'One dedicated Junior House (Grades IV–VII) and five Senior Houses (Grades VIII–XII) fostering lifelong sisterhood.',
                },
                {
                  num: '04',
                  title: 'Academic Development',
                  text: 'Smart classrooms, specialized science & robotics labs, and bilingual global readiness across CBSE and Cambridge.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  className={`p-6 rounded-xl border ${
                    blueprintMode
                      ? 'border-dashed border-slate-400 bg-[#F8FAFC] text-[#0F2342]'
                      : 'border-white/15 bg-white/5 text-white'
                  }`}
                >
                  <span className={`font-mono text-xs ${blueprintMode ? 'text-[#A37828]' : 'text-[#D8B268]'}`}>
                    {pillar.num}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold">{pillar.title}</h3>
                  <p className={`mt-2 text-xs leading-relaxed ${blueprintMode ? 'text-slate-600' : 'text-white/75'}`}>
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. ADMISSIONS SECTION (SIMPLE 4-STEP PROCESS) */}
        <section id="wf-admissions" className="px-6 lg:px-10 py-16 border-b border-stone-200">
          <div className="max-w-[1200px] mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-xl space-y-2">
                {blueprintMode && (
                  <p className="text-[11px] font-mono text-slate-500">
                    SECTION 06 · 4-STEP ADMISSIONS ROADMAP (SOLVES UI-02 REGISTRATION VS APPLICATION CONFUSION)
                  </p>
                )}
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                  Admissions 2026–27 · Grades IV to XII
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  A Clear Four-Step Path to Enrollment
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
                Registration Fee: ₹25,000 · Annual Tuition &amp; Boarding: ~₹10.5–11 Lakhs · Written Assessment: English, Science &amp; Math
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: 'Step 01',
                  title: 'Submit Enquiry',
                  desc: 'Share parent, student, and target grade details in under 45 seconds to receive the digital prospectus.',
                },
                {
                  step: 'Step 02',
                  title: 'Connect with Admissions Team',
                  desc: 'Speak with an admissions counselor within 24 hours on curriculum fit (CBSE or Cambridge) and boarding readiness.',
                },
                {
                  step: 'Step 03',
                  title: 'Complete Registration',
                  desc: 'Submit the unified registration form online (₹25,000 fee) along with birth certificate, Aadhar, and recent report cards.',
                },
                {
                  step: 'Step 04',
                  title: 'Assessment & Interaction',
                  desc: 'Student completes an aptitude check in English, Science, and Mathematics followed by a family interaction with the Principal.',
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className={`p-6 rounded-xl border ${
                    blueprintMode
                      ? 'border-dashed border-slate-400 bg-white'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#A37828]">{s.step}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#0F2342]">{s.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ENQUIRY FORM */}
        <section
          id="wf-enquiry"
          className={`px-6 lg:px-10 py-16 border-b border-stone-200 ${
            blueprintMode ? 'bg-white' : 'bg-[#F2EFE8]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              {blueprintMode && (
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 07 · ENQUIRY FORM (SOLVES UI-05 MISSING STUDENT/GRADE CONTEXT)
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                Start Your Daughter’s Journey
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Request Prospectus &amp; Schedule an Interaction
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Complete this short form so our counselor can prepare grade-specific curriculum and boarding house details before calling you.
              </p>
              <div className="pt-2 space-y-2 text-xs text-[#0F2342] border-t border-stone-300">
                <p>✓ 24-hour personalized counselor response</p>
                <p>✓ Complete Fee &amp; Imprest breakdown PDF</p>
                <p>✓ Virtual or in-person Dehradun campus tour booking</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryFormWidget blueprintMode={blueprintMode} />
            </div>
          </div>
        </section>

        {/* 8. CAMPUS AND BOARDING FACILITIES */}
        <section id="wf-facilities" className="px-6 lg:px-10 py-16 border-b border-stone-200">
          <div className="max-w-[1200px] mx-auto space-y-8">
            <div className="max-w-2xl space-y-2">
              {blueprintMode && (
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 08 · CAMPUS &amp; BOARDING FACILITIES (2-COLUMN EDITORIAL MEDIA GRID)
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                Campus &amp; Boarding Life
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Designed for Study, Rest, Athletics, and Wellbeing
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <ResilientImage
                  src={GENERATED_IMAGES.boardingResidence}
                  alt="Ecole Globale residential boarding house common lounge and study alcove"
                  blueprintMode={blueprintMode}
                  blueprintLabel="Boarding House Interior"
                  aspectLabel="4:3"
                  className="w-full aspect-[4/3] object-cover rounded-xl border border-stone-200"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F2342]">
                    Six Warm Residential Houses &amp; 24/7 Care
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Separate junior and senior houses mentored by resident housemistresses and matrons, complemented by an on-campus infirmary and balanced dining hall.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <ResilientImage
                  src={GENERATED_IMAGES.holisticSports}
                  alt="Ecole Globale 40-acre Dehradun sports complex and tennis courts"
                  blueprintMode={blueprintMode}
                  blueprintLabel="40-Acre Athletic Grounds"
                  aspectLabel="4:3"
                  className="w-full aspect-[4/3] object-cover rounded-xl border border-stone-200"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F2342]">
                    40-Acre Athletic &amp; Co-Curricular Grounds
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Championship tennis courts, swimming pavilion, track fields, horse riding, visual arts studios, and debate societies build resilient teamwork.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. PARENT TESTIMONIALS */}
        <section className="px-6 lg:px-10 py-16 border-b border-stone-200 bg-white">
          <div className="max-w-[1200px] mx-auto space-y-8">
            <div className="space-y-2">
              {blueprintMode && (
                <p className="text-[11px] font-mono text-slate-500">
                  SECTION 09 · PARENT TESTIMONIALS (ATTRIBUTABLE SOCIAL PROOF)
                </p>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                Parent Perspectives
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                Voices from the Ecole Globale Community
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  quote:
                    'Moving our daughter from Mumbai into Grade VI boarding felt daunting at first. Within one term, her housemistress’s weekly updates and structured study hours helped her settle happily and excel in Cambridge science.',
                  parent: 'Dr. Kavita & Rajeshwar Nair',
                  context: 'Parents of Grade VIII Boarder · Mumbai',
                },
                {
                  quote:
                    'What distinguishes Ecole Globale is the balance between academic discipline and genuine emotional care. Our daughter gained public speaking confidence through debate and athletics while feeling deeply supported.',
                  parent: 'Sunita & Vikramaditya Singh',
                  context: 'Parents of Grade XI CBSE Student · New Delhi',
                },
              ].map((t) => (
                <blockquote
                  key={t.parent}
                  className={`p-6 rounded-xl border ${
                    blueprintMode ? 'border-dashed border-slate-400 bg-[#F8FAFC]' : 'border-stone-200 bg-[#FAF8F4]'
                  }`}
                >
                  <p className="font-serif italic text-base text-[#0F2342] leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="mt-4 pt-3 border-t border-stone-200 text-xs">
                    <span className="font-semibold text-[#0F2342]">{t.parent}</span>
                    <span className="mx-2 text-slate-400">·</span>
                    <span className="text-slate-600">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 10. CONTACT SECTION & PROFESSIONAL FOOTER */}
        <footer id="wf-contact" className="bg-[#09162B] text-white px-6 lg:px-10 py-14">
          <div className="max-w-[1200px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="sm:col-span-2 lg:col-span-1 space-y-3">
              <p className="font-serif text-xl font-bold text-white">Ecole Globale</p>
              <p className="text-xs text-white/70 leading-relaxed">
                International Girls’ School, Dehradun. Empowering young women from Grades IV to XII in an inspiring residential community.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#D8B268]">Campus Address</p>
              <p className="flex items-start gap-2 text-white/75 leading-relaxed">
                <MapPin className="w-4 h-4 shrink-0 text-[#D8B268] mt-0.5" />
                <span>Village Horawalla, Near Sahaspur, Dehradun – 248197, Uttarakhand, India</span>
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#D8B268]">Admissions Desk</p>
              <p className="flex items-center gap-2 text-white/75">
                <Phone className="w-4 h-4 shrink-0 text-[#D8B268]" />
                <span className="font-mono">+91-9557291888 / 0135-3985400</span>
              </p>
              <p className="flex items-center gap-2 text-white/75">
                <Mail className="w-4 h-4 shrink-0 text-[#D8B268]" />
                <span>ecoleglobale@gmail.com</span>
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#D8B268]">Admissions Links</p>
              <ul className="space-y-1.5 text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToBlock('wf-admissions', 'Admissions')}
                    className="hover:text-white cursor-pointer"
                  >
                    Admission Procedure
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToBlock('wf-enquiry', 'Admissions')}
                    className="hover:text-white cursor-pointer"
                  >
                    Fee Structure &amp; Registration
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToBlock('wf-about', 'About')}
                    className="hover:text-white cursor-pointer"
                  >
                    CBSE &amp; Cambridge Academics
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-[1200px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
            <span>© 2026 Ecole Globale International Girls’ School, Dehradun</span>
            <span>Redesigned Homepage Prototype · UX Case Study by Ecoleeduads</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
