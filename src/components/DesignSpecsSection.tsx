import React from 'react';
import { COLOR_TOKENS, DESIGN_DECISIONS } from '../data/uxReportData';

export const DesignSpecsSection: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Figma Design System Tokens */}
      <div className="space-y-6">
        <div className="border-b border-stone-200 pb-4">
          <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
            Part 4 · Figma Design Specifications
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] mt-1">
            Visual Language, Color Contrast &amp; Component Tokens
          </h3>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Engineered around a 60-30-10 color budget—60% Warm Alabaster neutral canvas, 30% Heritage Navy &amp; Limestone structural surfaces, and 10% Crest Gold reserved exclusively for primary actions.
          </p>
        </div>

        {/* Color Swatches Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLOR_TOKENS.map((token) => (
            <div key={token.hex} className="rounded-xl border border-stone-200 bg-white overflow-hidden">
              <div
                className="h-20 w-full border-b border-stone-200 flex items-end justify-between p-3"
                style={{ backgroundColor: token.hex }}
              >
                <span
                  className={`font-mono text-xs font-medium px-2 py-0.5 rounded ${
                    token.hex === '#FAF8F4' || token.hex === '#F2EFE8' || token.hex === '#FFFFFF'
                      ? 'bg-[#0F2342] text-white'
                      : 'bg-white/90 text-[#0F2342]'
                  }`}
                >
                  {token.hex}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-base font-semibold text-[#0F2342]">{token.name}</h4>
                  <span className="text-[11px] font-mono text-[#A37828]">
                    {token.contrastOnPaper || token.contrastOnNavy}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-700">{token.role}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{token.usage}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Typography & Spacing Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Typography Scale */}
          <div className="lg:col-span-7 p-6 rounded-xl border border-stone-200 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h4 className="font-serif text-lg font-semibold text-[#0F2342]">
                Typography Pairing (2 + 1 Rule)
              </h4>
              <span className="text-xs font-mono text-slate-500">Playfair Display · Plus Jakarta Sans</span>
            </div>
            <div className="divide-y divide-stone-100 text-sm">
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342]">
                  Hero Display H1
                </span>
                <span className="font-mono text-xs text-slate-500">Playfair Display · 48px / 1.15 · SemiBold</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-serif text-xl font-semibold text-[#0F2342]">
                  Section Heading H2
                </span>
                <span className="font-mono text-xs text-slate-500">Playfair Display · 30px / 1.25 · SemiBold</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-sans text-base text-slate-700">
                  Body Copy &amp; Policy Prose (65ch measure)
                </span>
                <span className="font-mono text-xs text-slate-500">Plus Jakarta Sans · 16px / 1.65 · Regular</span>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-mono text-xs text-[#0F2342] tabular-nums">
                  ₹25,000 · Step 01 · +91-9557291888
                </span>
                <span className="font-mono text-xs text-slate-500">JetBrains Mono · 12px · Tabular Nums</span>
              </div>
            </div>
          </div>

          {/* 8pt Spacing, Button Hierarchy & Responsive Breakpoints */}
          <div className="lg:col-span-5 p-6 rounded-xl border border-stone-200 bg-white space-y-5">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="font-serif text-lg font-semibold text-[#0F2342]">
                Layout Grid, Spacing &amp; Button Hierarchy
              </h4>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-semibold text-[#0F2342]">Responsive Artboard Grids</p>
              <dl className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-stone-200">
                  <dt className="font-mono text-[#A37828]">Desktop</dt>
                  <dd className="mt-1 font-medium text-[#0F2342]">1440px · 12 col</dd>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-stone-200">
                  <dt className="font-mono text-[#A37828]">Tablet</dt>
                  <dd className="mt-1 font-medium text-[#0F2342]">768px · 8 col</dd>
                </div>
                <div className="p-2.5 rounded-lg bg-[#FAF8F4] border border-stone-200">
                  <dt className="font-mono text-[#A37828]">Mobile</dt>
                  <dd className="mt-1 font-medium text-[#0F2342]">390px · 4 col</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-semibold text-[#0F2342]">8pt Spacing Scale &amp; Radii</p>
              <p className="font-mono text-slate-600">
                8px · 16px · 24px · 32px · 48px · 64px · 96px | Radius: 8px buttons, 12px cards
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#0F2342]">Button Hierarchy</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#C4963E] text-[#09162B]">
                  Primary (Apply Now)
                </span>
                <span className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#0F2342] text-[#0F2342]">
                  Secondary (Explore)
                </span>
                <span className="text-xs font-semibold text-[#0F2342] underline underline-offset-4">
                  Tertiary Link
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 5: Design Decisions Linked to Usability Issues */}
      <div className="space-y-6">
        <div className="border-b border-stone-200 pb-4">
          <p className="text-xs font-mono uppercase tracking-wider text-[#A37828]">
            Part 5 · Evidence-Based Design Decisions
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2342] mt-1">
            Mapping Every Interface Choice to a Verified Usability Issue
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {DESIGN_DECISIONS.map((dd) => (
            <div key={dd.id} className="p-6 rounded-xl border border-stone-200 bg-white space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#A37828] font-medium">{dd.id}</span>
                <span className="text-slate-500">Solves {dd.linkedIssues.join(', ')}</span>
              </div>
              <h4 className="font-serif text-lg font-semibold text-[#0F2342]">{dd.decision}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{dd.rationale}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
