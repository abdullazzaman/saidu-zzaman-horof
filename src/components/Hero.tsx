import React, { useState } from 'react';
import { Mail, Linkedin, Copy, Check, ExternalLink, Sparkles, FileText, ArrowRight } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_DETAILS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Subtle ambient backdrop glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Grid Hero: Left Typography / Right Visual container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status / Availability Kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-md tracking-wide">
              <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-400"></span>
              <span>Available for Remote Opportunities & Freelance Projects</span>
            </div>

            {/* Main Headline with balanced wrap */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] font-display">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 dark:from-amber-200 dark:via-amber-400 dark:to-amber-500">{PERSONAL_DETAILS.name}</span>
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                Aspiring Digital Professional & Creative Specialist
              </p>
            </div>

            {/* Core Value Proposition Prose */}
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              Motivated, detail-oriented, and passionate about creating engaging digital content, designing visually appealing graphics, developing user-friendly websites, and managing social media platforms effectively.
            </p>

            {/* Primary CTA cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-all duration-200 shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25 cursor-pointer whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap shadow-sm"
              >
                <Mail className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                <span>Contact Directly</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-300 bg-white/70 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-slate-300 dark:border-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-sm"
              >
                <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>View CV Summary</span>
              </button>
            </div>

            {/* Quick Contact Micro-Row */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800/70 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2 bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 shadow-sm">
                <span className="text-slate-700 dark:text-slate-300 font-mono select-all">{PERSONAL_DETAILS.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 hover:text-amber-500 dark:hover:text-amber-400 transition-colors ml-1 cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                {copiedEmail && <span className="text-emerald-500 dark:text-emerald-400 font-medium">Copied!</span>}
              </div>

              <a
                href={PERSONAL_DETAILS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white rounded-lg transition-colors shadow-sm"
              >
                <Linkedin className="w-3.5 h-3.5 text-sky-500" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <div className="text-slate-500 hidden sm:inline font-medium">
                Worldwide Remote Ready
              </div>
            </div>
          </div>

          {/* Right Column: Visual Container with User Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-500/30 via-slate-400/20 to-blue-500/20 dark:via-slate-700/20 rounded-2xl blur-sm -z-10"></div>

              {/* Main Photo Card */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl">
                <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 relative">
                  <img
                    src={PERSONAL_DETAILS.profilePhoto}
                    alt={`${PERSONAL_DETAILS.name} - Portrait`}
                    className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes('public')) {
                        target.src = '/public' + PERSONAL_DETAILS.profilePhoto;
                      }
                    }}
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Bottom Portrait Bar */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800/80">
                    <p className="text-sm font-semibold text-white tracking-wide">{PERSONAL_DETAILS.name}</p>
                    <p className="text-xs text-slate-300">Digital Specialist · 4 Core Pillars</p>
                  </div>
                </div>

                {/* Floating pill highlight */}
                <div className="absolute top-4 right-4 bg-slate-950/85 backdrop-blur-md border border-slate-800 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Portfolio 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Metric & Pillars Strip below split */}
        <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Pillar 01</span>
            <p className="text-base font-bold text-slate-900 dark:text-white">Social Media</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Strategy, growth & community</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Pillar 02</span>
            <p className="text-base font-bold text-slate-900 dark:text-white">Graphic Design</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Brand identity & visuals</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Pillar 03</span>
            <p className="text-base font-bold text-slate-900 dark:text-white">Web Development</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Responsive, modern interfaces</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Pillar 04</span>
            <p className="text-base font-bold text-slate-900 dark:text-white">Content Writing</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Compelling copy & storytelling</p>
          </div>
        </div>
      </div>
    </section>
  );
};
