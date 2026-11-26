import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';

interface EnquiryFormWidgetProps {
  compact?: boolean;
  blueprintMode?: boolean;
  defaultCurriculum?: 'CBSE' | 'Cambridge International';
}

interface FormState {
  parentName: string;
  studentName: string;
  grade: string;
  phone: string;
  email: string;
}

const GRADES = [
  'Grade IV (Junior Boarding)',
  'Grade V (Junior Boarding)',
  'Grade VI (Junior Boarding)',
  'Grade VII (Junior Boarding)',
  'Grade VIII (Senior Boarding)',
  'Grade IX (CBSE / IGCSE)',
  'Grade X (CBSE / IGCSE)',
  'Grade XI (CBSE / A-Levels)',
  'Grade XII (CBSE / A-Levels)',
];

export const EnquiryFormWidget: React.FC<EnquiryFormWidgetProps> = ({
  compact = false,
  blueprintMode = false,
  defaultCurriculum,
}) => {
  const [form, setForm] = useState<FormState>({
    parentName: '',
    studentName: '',
    grade: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter parent or guardian name.';
    }
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter student full name.';
    }
    if (!form.grade) {
      nextErrors.grade = 'Select the grade applying for (IV–XII).';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`EG-2026-${randomCode}`);
  };

  const handleReset = () => {
    setForm({ parentName: '', studentName: '', grade: '', phone: '', email: '' });
    setErrors({});
    setSubmittedRef(null);
  };

  if (submittedRef) {
    return (
      <div
        className={`rounded-xl border p-6 sm:p-8 transition-all ${
          blueprintMode
            ? 'bg-[#F8FAFC] border-2 border-dashed border-[#475569] text-[#0F2342]'
            : 'bg-white border-stone-200 text-[#0F2342]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#0F2342] text-[#D8B268] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-2 flex-1">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
              Enquiry Confirmed · Ref {submittedRef}
            </p>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2342]">
              Thank you, {form.parentName}.
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              We have recorded an admission enquiry for <strong className="text-[#0F2342]">{form.studentName}</strong> ({form.grade}
              {defaultCurriculum ? `, ${defaultCurriculum}` : ''}). Our Admissions Counselor will reach out on{' '}
              <span className="font-mono text-xs text-[#0F2342]">{form.phone}</span> within 24 hours to share the prospectus and schedule an interaction.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-stone-300 text-[#0F2342] hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl border transition-colors ${
        blueprintMode
          ? 'bg-white border-2 border-dashed border-[#64748B] p-5 sm:p-6'
          : 'bg-white border-stone-200 p-6 sm:p-8'
      }`}
    >
      {blueprintMode && (
        <div className="mb-4 pb-2 border-b border-dashed border-slate-300 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>COMPONENT: SIMPLIFIED 5-FIELD ENQUIRY FORM</span>
          <span>TARGET: &lt; 45s COMPLETION</span>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="block text-xs font-semibold text-[#0F2342] mb-1.5">
            Parent / Guardian Name <span className="text-[#A37828]">*</span>
          </label>
          <input
            type="text"
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            placeholder="e.g., Meera Malhotra"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-[#FAF8F4]/50 text-[#0F2342] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C4963E] focus:border-[#0F2342]"
          />
          {errors.parentName && <p className="mt-1 text-xs text-red-700">{errors.parentName}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F2342] mb-1.5">
            Student Full Name <span className="text-[#A37828]">*</span>
          </label>
          <input
            type="text"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            placeholder="e.g., Ananya Malhotra"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-[#FAF8F4]/50 text-[#0F2342] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C4963E] focus:border-[#0F2342]"
          />
          {errors.studentName && <p className="mt-1 text-xs text-red-700">{errors.studentName}</p>}
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label className="block text-xs font-semibold text-[#0F2342] mb-1.5">
            Grade Applying For <span className="text-[#A37828]">*</span>
          </label>
          <select
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-[#FAF8F4]/50 text-[#0F2342] focus:outline-none focus:ring-2 focus:ring-[#C4963E] focus:border-[#0F2342]"
          >
            <option value="">Select Grade (IV to XII)</option>
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.grade && <p className="mt-1 text-xs text-red-700">{errors.grade}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F2342] mb-1.5">
            Phone Number <span className="text-[#A37828]">*</span>
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98110 XXXXX"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-[#FAF8F4]/50 text-[#0F2342] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C4963E] focus:border-[#0F2342]"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F2342] mb-1.5">
            Email Address <span className="text-[#A37828]">*</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="parent@example.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 bg-[#FAF8F4]/50 text-[#0F2342] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C4963E] focus:border-[#0F2342]"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-slate-500">
          Admissions desk responds within 24 hours · Direct line: +91-9557291888
        </p>
        <button
          type="submit"
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            blueprintMode
              ? 'bg-[#0F2342] text-white border-2 border-[#0F2342]'
              : 'bg-[#C4963E] text-[#09162B] hover:bg-[#D8B268]'
          }`}
        >
          <span>Submit Enquiry</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
