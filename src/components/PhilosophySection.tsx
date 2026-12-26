import React from 'react';
import { WORK_PROCESS } from '../data/portfolioData';
import { ShieldCheck, CheckCircle2, MessageSquareHeart } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
          <div className="text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
            Work Process & Standards
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Structured Workflow, Predictable Excellence
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            From initial concept to final polish, every project follows a structured methodology built on clear communication and attention to detail.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {WORK_PROCESS.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors space-y-3 relative group shadow-sm hover:shadow-md"
            >
              <div className="text-2xl font-black text-amber-600 dark:text-amber-400/80 font-mono">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors font-display">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Why Collaborate Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-amber-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-amber-950/20 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Professional Commitment
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display">
                What You Can Expect Working With Me
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                Whether you need a full-time remote contributor, a freelance design/dev sprint, or ongoing social media management, I bring energy, fast responsiveness, and a genuine drive to make your business stand out.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Proactive Async & Sync Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Strict Respect for Deadlines</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Iterative Revisions Until Done</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-md shadow-amber-500/15 cursor-pointer whitespace-nowrap"
              >
                <MessageSquareHeart className="w-4 h-4" />
                <span>Start a Conversation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
