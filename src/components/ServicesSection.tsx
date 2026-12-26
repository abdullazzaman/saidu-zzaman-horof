import React from 'react';
import { Share2, Palette, Code2, FileText, Check, ArrowRight } from 'lucide-react';
import { SERVICE_PILLARS, ServicePillar } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Share2':
        return <Share2 className="w-6 h-6 text-amber-500 dark:text-amber-400" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-pink-500 dark:text-pink-400" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-blue-500 dark:text-blue-400" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />;
      default:
        return <Code2 className="w-6 h-6 text-amber-500 dark:text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
          <div className="text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
            Areas of Interest & Expertise
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Four Core Pillars of Digital Craft
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Versatile capabilities designed to elevate digital presence, establish distinct brand identities, and turn ideas into functional, engaging realities.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICE_PILLARS.map((pillar: ServicePillar, index: number) => (
            <div
              key={pillar.id}
              className="relative rounded-2xl bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md"
            >
              <div className="space-y-5">
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 group-hover:scale-105 transition-transform">
                    {getIcon(pillar.iconName)}
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-500 uppercase">
                    Pillar 0{index + 1}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-400/90">
                    {pillar.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-300">
                    What I Deliver:
                  </p>
                  <ul className="space-y-2">
                    {pillar.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills & Tools list */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Core Tools & Techniques:</p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono">
                    {pillar.skillsAndTools.map((tool, idx) => (
                      <React.Fragment key={tool}>
                        <span className="text-slate-800 dark:text-slate-300 font-medium">{tool}</span>
                        {idx < pillar.skillsAndTools.length - 1 && <span className="text-slate-400 dark:text-slate-600">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between">
                <span className="text-xs text-slate-500 italic hidden sm:inline">
                  Ready to collaborate
                </span>
                <button
                  onClick={() => onSelectService(pillar.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors ml-auto group-hover:translate-x-1 cursor-pointer"
                >
                  <span>Inquire About {pillar.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
