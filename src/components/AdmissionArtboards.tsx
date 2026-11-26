import React, { useState } from 'react';
import { Check, FileText, IndianRupee, Clock, GraduationCap } from 'lucide-react';
import { EnquiryFormWidget } from './EnquiryFormWidget';

export const AdmissionArtboards: React.FC = () => {
  const [selectedCurriculum, setSelectedCurriculum] = useState<'CBSE' | 'Cambridge International'>('CBSE');
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'Submit Enquiry',
      timing: 'Day 1 · 1 Minute',
      owner: 'Parent Action',
      summary:
        'Parents complete the 5-field enquiry form with student name and target grade (IV–XII) to receive the official prospectus and fee sheet.',
      replaces: 'Replaces uncontextualized 4-field form',
    },
    {
      num: '02',
      title: 'Connect with Admissions Team',
      timing: 'Within 24 Hours',
      owner: 'School Counselor',
      summary:
        'An admissions advisor calls to clarify CBSE vs. Cambridge International pathways, junior/senior boarding houses, and campus visit slots.',
      replaces: 'Eliminates guesswork before paying fees',
    },
    {
      num: '03',
      title: 'Complete Registration',
      timing: '3–5 Days',
      owner: 'Unified Portal',
      summary:
        'Submit the single unified Registration & Application dossier online with the ₹25,000 registration fee, birth certificate, Aadhar copy, 2 photos, and last report card.',
      replaces: 'Unifies split "Registration" & "Application" pages',
    },
    {
      num: '04',
      title: 'Assessment & Interaction',
      timing: 'Scheduled Date',
      owner: 'Academic Panel',
      summary:
        'Candidate undertakes a grade-appropriate written assessment in English, Science, and Mathematics, followed by an interaction with the Principal.',
      replaces: 'Clarifies exact test subjects upfront',
    },
  ];

  return (
    <div className="space-y-10">
      {/* ARTBOARD 04: ADMISSION PROCESS SECTION */}
      <div className="rounded-xl border border-stone-300 bg-white overflow-hidden">
        <div className="bg-[#0F2342] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[#D8B268] font-medium">ARTBOARD 04</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Focused Admission Process Section Component</span>
          </div>
          <span className="text-xs font-mono text-white/75">Interactive Step Inspector</span>
        </div>

        <div className="p-6 sm:p-10 bg-[#FAF8F4] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                Unified Admission Roadmap
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] mt-1">
                From First Enquiry to Campus Welcome in Four Steps
              </h3>
            </div>
            <p className="text-xs text-slate-600 max-w-sm">
              Click any step below to inspect parent vs. school responsibilities and required documentation.
            </p>
          </div>

          {/* 4-Step Interactive Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F2342] text-white border-[#0F2342]'
                      : 'bg-white text-[#0F2342] border-stone-200 hover:border-[#C4963E]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={isSelected ? 'text-[#D8B268]' : 'text-[#A37828]'}>STEP {s.num}</span>
                    <span className={isSelected ? 'text-white/70' : 'text-slate-500'}>{s.timing}</span>
                  </div>
                  <h4 className="mt-3 font-serif text-lg font-semibold">{s.title}</h4>
                  <p className={`mt-2 text-xs leading-relaxed ${isSelected ? 'text-white/80' : 'text-slate-600'}`}>
                    {s.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Step Detail Strip */}
          <div className="p-5 rounded-xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                <span className="text-[#0F2342] font-semibold">Step {steps[activeStep].num}: {steps[activeStep].title}</span>
                <span>·</span>
                <span>{steps[activeStep].owner}</span>
              </div>
              <p className="text-sm text-slate-700">{steps[activeStep].summary}</p>
            </div>
            <div className="text-xs font-mono text-[#A37828] shrink-0">
              UX Fix: {steps[activeStep].replaces}
            </div>
          </div>
        </div>
      </div>

      {/* ARTBOARD 03: DEDICATED ADMISSION ENQUIRY PAGE */}
      <div className="rounded-xl border border-stone-300 bg-white overflow-hidden">
        <div className="bg-[#0F2342] text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[#D8B268] font-medium">ARTBOARD 03</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Dedicated Admission Enquiry Page (/admissions/enquire)</span>
          </div>
          <span className="text-xs font-mono text-white/75">Conversion Landing Artboard</span>
        </div>

        <div className="p-6 sm:p-10 bg-[#FAF8F4]">
          <div className="max-w-[1120px] mx-auto grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Context, Curriculum Toggle, Fee Snapshot & Document Checklist */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A37828]">
                  Admissions 2026–27 · Dehradun
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] mt-1">
                  Begin Your Daughter’s Residential Journey
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Open for boarding admissions in Grades IV through XII. Select your preferred academic board below to tailor your enquiry.
                </p>
              </div>

              {/* Interactive Curriculum Selector */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#0F2342] flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#A37828]" />
                  <span>Preferred Academic Curriculum</span>
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F2EFE8] border border-stone-200">
                  {(['CBSE', 'Cambridge International'] as const).map((board) => (
                    <button
                      key={board}
                      type="button"
                      onClick={() => setSelectedCurriculum(board)}
                      className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        selectedCurriculum === board
                          ? 'bg-[#0F2342] text-white'
                          : 'text-slate-700 hover:text-[#0F2342]'
                      }`}
                    >
                      {board}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Fee Transparency Snapshot */}
              <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2342] flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-[#A37828]" />
                    <span>Fee Snapshot ({selectedCurriculum})</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">India &amp; SAARC</span>
                </div>
                <dl className="divide-y divide-stone-100 text-xs">
                  <div className="py-2 flex justify-between">
                    <dt className="text-slate-600">Registration Fee (One-time)</dt>
                    <dd className="font-mono font-medium text-[#0F2342] tabular-nums">₹25,000</dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-slate-600">Admission Fee (One-time)</dt>
                    <dd className="font-mono font-medium text-[#0F2342] tabular-nums">₹1,00,000</dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-slate-600">Caution Deposit (Refundable)</dt>
                    <dd className="font-mono font-medium text-[#0F2342] tabular-nums">₹1,00,000</dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-slate-600">Annual Tuition &amp; Boarding</dt>
                    <dd className="font-mono font-medium text-[#0F2342] tabular-nums">
                      {selectedCurriculum === 'CBSE' ? '~₹10.5 Lakhs / yr' : '~₹11.0+ Lakhs / yr'}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Verified Document Checklist */}
              <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2342] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#A37828]" />
                  <span>Documents Needed at Registration</span>
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {[
                    'Copy of Birth Certificate',
                    '2 recent passport-size colour photographs',
                    'Copy of Student Aadhar Card',
                    'Last examination academic progress report',
                  ].map((doc) => (
                    <li key={doc} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#A37828] shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2 border-t border-stone-100 text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#A37828]" />
                  <span>90-day written notice applies to term withdrawals.</span>
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Conversion Form */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-4 rounded-xl bg-[#0F2342] text-white flex items-center justify-between text-xs">
                <span>Selected Track: <strong className="text-[#D8B268]">{selectedCurriculum}</strong></span>
                <span className="font-mono text-white/75">Direct Desk: +91-9557291888</span>
              </div>
              <EnquiryFormWidget defaultCurriculum={selectedCurriculum} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
