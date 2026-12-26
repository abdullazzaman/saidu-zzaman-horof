import React, { useState, useEffect } from 'react';
import { X, Printer, Copy, Check, Mail, Linkedin, FileText, CheckCircle2 } from 'lucide-react';
import { PERSONAL_DETAILS, SERVICE_PILLARS, SOFT_SKILLS, CORE_VALUES } from '../data/portfolioData';
import { formatResumeSummary } from '../utils/portfolioUtils';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    const summary = formatResumeSummary(PERSONAL_DETAILS);
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10 max-h-[92vh] overflow-y-auto space-y-8 text-slate-800 dark:text-slate-200 print:p-0 print:border-none print:shadow-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (Hidden on print) */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 print:hidden">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
            <FileText className="w-4 h-4" />
            <span>Digital Curriculum Vitae (CV)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer ml-1"
              aria-label="Close CV modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Header */}
        <div className="space-y-3 border-b border-slate-200 dark:border-slate-800/80 pb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            {PERSONAL_DETAILS.name}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-amber-700 dark:text-amber-400">
            {PERSONAL_DETAILS.title}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
              <Mail className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              {PERSONAL_DETAILS.email}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
              <Linkedin className="w-3.5 h-3.5 text-sky-500" />
              {PERSONAL_DETAILS.linkedInDisplay}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_DETAILS.location}</span>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Professional Summary
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Creative, motivated, and detail-oriented aspiring digital professional with deep passion for Social Media Management, Graphic Design, Web Development, and Content Writing. Experienced in designing appealing visuals, managing digital platforms, crafting high-converting copy, and coding responsive modern web interfaces. Quick learner with excellent communication, time management, and problem-solving abilities seeking remote roles and freelance projects.
          </p>
        </div>

        {/* 4 Pillars of Competence */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Areas of Expertise & Capabilities
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">{pillar.title}</h4>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {pillar.deliverables.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills & Guiding Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Professional Attributes
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {SOFT_SKILLS.map((skill) => (
                <li key={skill.title} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400"></span>
                  <span className="font-semibold text-slate-900 dark:text-white">{skill.title}:</span>
                  <span className="text-slate-600 dark:text-slate-400">{skill.description.split('.')[0]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Principles & Values
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {CORE_VALUES.map((val) => (
                <li key={val.title} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"></span>
                  <span className="font-semibold text-slate-900 dark:text-white">{val.title}</span>
                  <span className="text-slate-500">— {val.subtitle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 print:text-slate-700">
          Available immediately for remote employment, freelance contracts, and digital collaborations.
        </div>
      </div>
    </div>
  );
};
