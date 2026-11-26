import React, { useState, useRef } from 'react';
import { Menu, X, ArrowRight, Phone, MapPin } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/uxReportData';
import { ResilientImage } from './ResilientImage';
import { EnquiryFormWidget } from './EnquiryFormWidget';

export const EcoleWireframeMobile: React.FC = () => {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const jumpMobile = (id: string) => {
    setDrawerOpen(false);
    const el = scrollContainerRef.current?.querySelector(`#${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="rounded-xl border border-stone-300 bg-white overflow-hidden">
      {/* Artboard Toolbar */}
      <div className="bg-[#0F2342] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#D8B268] font-medium">ARTBOARD 02</span>
          <span aria-hidden="true" className="text-white/30">·</span>
          <span>Mobile Homepage Wireframe (390 × 844 Viewport · 4-Col Grid)</span>
        </div>

        <div className="inline-flex items-center p-0.5 rounded-lg bg-white/10 border border-white/15">
          <button
            type="button"
            onClick={() => setBlueprintMode(false)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              !blueprintMode ? 'bg-[#C4963E] text-[#09162B]' : 'text-white/80 hover:text-white'
            }`}
          >
            Visual Design
          </button>
          <button
            type="button"
            onClick={() => setBlueprintMode(true)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              blueprintMode ? 'bg-[#C4963E] text-[#09162B]' : 'text-white/80 hover:text-white'
            }`}
          >
            Blueprint
          </button>
        </div>
      </div>

      {/* Centered 390px Architectural Mobile Viewport */}
      <div className="p-6 sm:p-10 bg-[#F2EFE8] flex flex-col lg:flex-row items-start justify-center gap-10">
        <div className="w-full max-w-[390px] mx-auto lg:mx-0 bg-white rounded-2xl border-2 border-[#0F2342] shadow-sm overflow-hidden flex flex-col">
          {/* 56px Compact Sticky Header (<= 7% of 844px mobile viewport) */}
          <div className="sticky top-0 z-20 h-[56px] px-4 bg-white border-b border-stone-200 flex items-center justify-between">
            <span className="font-serif text-base font-bold text-[#0F2342] whitespace-nowrap">
              Ecole Globale
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpMobile('m-enquiry')}
                className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#C4963E] text-[#09162B] whitespace-nowrap cursor-pointer"
              >
                Apply Now
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="w-11 h-11 flex items-center justify-center rounded-md text-[#0F2342] hover:bg-stone-100 cursor-pointer"
              >
                {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Overlay */}
          {drawerOpen && (
            <div className="bg-[#0F2342] text-white px-5 py-4 border-b border-white/15 space-y-1">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#D8B268] mb-2">
                Single-Level Mobile Menu (Zero Nested Dropdowns)
              </p>
              {[
                { label: 'Home', id: 'm-hero' },
                { label: 'About School', id: 'm-about' },
                { label: 'Academics & Wellbeing', id: 'm-why' },
                { label: 'Boarding Life', id: 'm-facilities' },
                { label: '4-Step Admissions', id: 'm-admissions' },
                { label: 'Enquiry Form', id: 'm-enquiry' },
                { label: 'Contact Dehradun Campus', id: 'm-footer' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpMobile(item.id)}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 rounded-lg text-sm font-medium text-white hover:bg-white/10 text-left cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#D8B268]" />
                </button>
              ))}
            </div>
          )}

          {/* Scrollable 390px Body */}
          <div ref={scrollContainerRef} className="max-h-[680px] overflow-y-auto divide-y divide-stone-200">
            {/* Mobile Hero */}
            <section id="m-hero" className="relative">
              {blueprintMode ? (
                <div className="p-4 space-y-3 bg-[#F8FAFC]">
                  <span className="text-[10px] font-mono text-slate-500">MOBILE HERO · 4-COL STACK</span>
                  <ResilientImage
                    src={GENERATED_IMAGES.heroCampus}
                    alt="Ecole Globale Campus"
                    blueprintMode={true}
                    blueprintLabel="Campus Hero Banner"
                    aspectLabel="16:9"
                    className="w-full h-36 rounded-lg"
                  />
                  <h3 className="font-serif text-xl font-bold text-[#0F2342]">
                    Where Young Women Lead with Confidence
                  </h3>
                  <p className="text-xs text-slate-600">
                    40-acre residential girls’ school in Dehradun · Grades IV–XII · CBSE &amp; Cambridge.
                  </p>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => jumpMobile('m-enquiry')}
                      className="w-full min-h-[44px] rounded-lg bg-[#0F2342] text-white text-xs font-semibold cursor-pointer"
                    >
                      Apply for Admission
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpMobile('m-facilities')}
                      className="w-full min-h-[44px] rounded-lg border border-[#0F2342] text-[#0F2342] text-xs font-semibold cursor-pointer"
                    >
                      Explore Campus
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative min-h-[340px] flex items-end p-5 text-white">
                  <ResilientImage
                    src={GENERATED_IMAGES.heroCampus}
                    alt="Ecole Globale campus in Dehradun"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09162B]/95 via-[#09162B]/65 to-[#09162B]/20" />
                  <div className="relative z-10 space-y-2.5">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#D8B268]">
                      Dehradun · Grades IV–XII
                    </p>
                    <h3 className="font-serif text-2xl font-semibold leading-tight">
                      Where Young Women Lead with Confidence
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed">
                      CBSE &amp; Cambridge International residential schooling across 40 lush Doon Valley acres.
                    </p>
                    <div className="pt-1 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => jumpMobile('m-enquiry')}
                        className="w-full min-h-[44px] rounded-lg bg-[#C4963E] text-[#09162B] text-xs font-semibold cursor-pointer"
                      >
                        Apply for Admission
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpMobile('m-facilities')}
                        className="w-full min-h-[44px] rounded-lg border border-white/40 text-white text-xs font-semibold cursor-pointer"
                      >
                        Explore Campus
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Mobile Quick Info */}
            <section id="m-about" className="p-4 bg-[#FAF8F4] space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A37828]">
                At a Glance
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  ['Academic Excellence', 'CBSE & Cambridge'],
                  ['6 Boarding Houses', 'Junior & Senior'],
                  ['Student Wellbeing', '24/7 Pastoral Care'],
                  ['40-Acre Campus', 'Sports & Arts'],
                ].map(([title, sub]) => (
                  <div key={title} className="p-3 rounded-lg bg-white border border-stone-200">
                    <p className="text-xs font-semibold text-[#0F2342]">{title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Mobile Why Choose */}
            <section id="m-why" className="p-4 bg-white space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A37828]">
                Why Ecole Globale
              </p>
              <h4 className="font-serif text-lg font-semibold text-[#0F2342]">
                Safe, Structured &amp; Nurturing
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated housemothers, on-site infirmary, low student-teacher ratios, and progressive mentoring from Grade IV through XII.
              </p>
            </section>

            {/* Mobile 4-Step Admissions */}
            <section id="m-admissions" className="p-4 bg-[#FAF8F4] space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A37828]">
                4-Step Admission Path
              </p>
              <div className="space-y-2">
                {[
                  '01. Submit Online Enquiry',
                  '02. Connect with Admissions Team',
                  '03. Complete Registration (₹25,000)',
                  '04. Written Assessment & Interaction',
                ].map((step) => (
                  <div
                    key={step}
                    className="p-3 rounded-lg bg-white border border-stone-200 text-xs font-medium text-[#0F2342]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </section>

            {/* Mobile Facilities */}
            <section id="m-facilities" className="p-4 bg-white space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A37828]">
                Boarding &amp; Campus
              </p>
              <ResilientImage
                src={GENERATED_IMAGES.boardingResidence}
                alt="Ecole Globale boarding residence lounge"
                blueprintMode={blueprintMode}
                blueprintLabel="Boarding House Lounge"
                aspectLabel="4:3"
                className="w-full h-40 object-cover rounded-lg border border-stone-200"
              />
              <p className="text-xs text-slate-600 leading-relaxed">
                65 girls per house with resident pastoral mentors, nutritious dining, tennis courts, and smart classrooms.
              </p>
            </section>

            {/* Mobile Enquiry Form */}
            <section id="m-enquiry" className="p-4 bg-[#F2EFE8] space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A37828]">
                Admission Enquiry
              </p>
              <EnquiryFormWidget compact={true} blueprintMode={blueprintMode} />
            </section>

            {/* Mobile Footer */}
            <footer id="m-footer" className="p-5 bg-[#09162B] text-white space-y-2 text-xs">
              <p className="font-serif text-base font-bold">Ecole Globale, Dehradun</p>
              <p className="flex items-start gap-2 text-white/75">
                <MapPin className="w-3.5 h-3.5 text-[#D8B268] shrink-0 mt-0.5" />
                <span>Village Horawalla, Sahaspur, Dehradun – 248197</span>
              </p>
              <p className="flex items-center gap-2 text-white/75 font-mono">
                <Phone className="w-3.5 h-3.5 text-[#D8B268] shrink-0" />
                <span>+91-9557291888</span>
              </p>
            </footer>
          </div>
        </div>

        {/* Mobile Annotations Column */}
        <div className="max-w-md space-y-5 text-sm">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              Mobile UX Engineering Notes
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#0F2342] mt-1">
              Solving Mobile Dropdown &amp; Scroll Friction
            </h3>
          </div>

          <div className="space-y-4">
            {[
              {
                title: '1. ≤15% Sticky Viewport Budget',
                detail:
                  'Top bar height is strictly 56px (~6.6% of an 844px viewport), pairing a crisp wordmark, direct "Apply Now" pill-free rectangular CTA, and a 44×44px menu button.',
              },
              {
                title: '2. Zero Nested Dropdown Accordions',
                detail:
                  'Replaces the live website’s 6-link nested Admission submenu with a flat 7-item slide-out drawer where every destination has a 44px minimum touch height.',
              },
              {
                title: '3. Single-Column Stacked Cards',
                detail:
                  'Quick information uses a 2×2 compact grid while the 4-step admission process and 5-field enquiry form stack cleanly with 16px side margins.',
              },
              {
                title: '4. High-Contrast Gradient Scrim',
                detail:
                  'Hero text sits over a bottom-up #09162B 95%-to-20% scrim guaranteeing >8:1 contrast across bright sky and lawn regions of the campus photo.',
              },
            ].map((note) => (
              <div key={note.title} className="p-4 rounded-xl bg-white border border-stone-200">
                <h4 className="font-semibold text-[#0F2342]">{note.title}</h4>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{note.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
