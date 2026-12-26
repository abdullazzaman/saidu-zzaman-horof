import React from 'react';
import { Zap, MessageSquare, Clock, Lightbulb, CheckCircle2, Award, HeartHandshake } from 'lucide-react';
import { PERSONAL_DETAILS, SOFT_SKILLS, CORE_VALUES } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'Lightbulb':
        return <Lightbulb className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 border-t border-slate-200 dark:border-slate-900 bg-slate-100/50 dark:bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16">
          <div className="text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
            Background & Mindset
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            About Md. Saiduzzaman Horof
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-3xl">
            A creative, motivated, and detail-oriented digital professional focused on delivering measurable value across design, code, social platforms, and copy.
          </p>
        </div>

        {/* Narrative & Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-slate-700 dark:text-slate-300 space-y-4 text-base leading-relaxed">
              <p>{PERSONAL_DETAILS.bioParagraphs[0]}</p>
              <p>{PERSONAL_DETAILS.bioParagraphs[1]}</p>
              <p>{PERSONAL_DETAILS.bioParagraphs[2]}</p>
            </div>

            {/* Personal Quote Card */}
            <div className="p-6 rounded-xl bg-white dark:bg-gradient-to-br dark:from-slate-900/90 dark:to-slate-900/40 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">
              <p className="italic text-base sm:text-lg font-medium text-amber-700 dark:text-amber-200/90 leading-snug">
                "{PERSONAL_DETAILS.quote}"
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 font-semibold uppercase tracking-wider">
                — Saiduzzaman's Working Philosophy
              </p>
            </div>

            {/* Seeking Opportunities Callout */}
            <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                <HeartHandshake className="w-4 h-4" />
                <span>Open for New Opportunities</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Currently seeking remote job positions, freelance projects, and professional collaborations where I can apply my skills, gain practical experience, and contribute to tangible business growth.
              </p>
            </div>
          </div>

          {/* Right Column: Key Competencies & Values */}
          <div className="lg:col-span-6 space-y-8">
            {/* Soft Skills & Working Strengths */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-display">
                <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                <span>Core Competencies & Strengths</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SOFT_SKILLS.map((skill) => (
                  <div
                    key={skill.title}
                    className="p-5 rounded-xl bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 space-y-2 shadow-sm"
                  >
                    <div className="p-2 w-fit rounded-lg bg-amber-500/10 border border-amber-500/20">
                      {getIcon(skill.icon)}
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{skill.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Values */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800/70">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Guiding Principles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.title}
                    className="p-4 rounded-xl bg-white/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 space-y-1.5 shadow-sm"
                  >
                    <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300">{val.title}</h4>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{val.subtitle}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
