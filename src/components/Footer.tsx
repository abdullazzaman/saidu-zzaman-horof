import React from 'react';
import { Mail, Linkedin, ArrowUp } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 py-12 text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <div className="space-y-1 text-center md:text-left">
            <a
              href="#"
              className="text-lg font-bold text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors tracking-tight font-display"
            >
              {PERSONAL_DETAILS.name}
            </a>
            <p className="text-xs text-slate-500">
              Aspiring Digital Professional & Creative Specialist
            </p>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#about" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">About</a>
            <a href="#services" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Portfolio</a>
            <a href="#philosophy" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Philosophy</a>
            <a href="#contact" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Contact</a>
            <button
              onClick={onOpenResume}
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
            >
              Resume
            </button>
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PERSONAL_DETAILS.email}`}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Email Md. Saiduzzaman Horof"
              aria-label="Email link"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_DETAILS.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-500 transition-colors"
              title="LinkedIn Profile"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
              title="Back to top"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quiet unboxed copyright */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_DETAILS.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Social Media</span>
            <span aria-hidden="true">·</span>
            <span>Graphic Design</span>
            <span aria-hidden="true">·</span>
            <span>Web Dev</span>
            <span aria-hidden="true">·</span>
            <span>Content Writing</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
