import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Copy, Check, Send, ExternalLink, MessageCircle, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';
import { validateContactForm, generateMailtoLink, ContactFormData } from '../utils/portfolioUtils';

interface ContactSectionProps {
  initialInquiryType?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialInquiryType }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    inquiryType: initialInquiryType || 'Remote Opportunity',
    message: ''
  });

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    if (initialInquiryType) {
      setFormData((prev) => ({ ...prev, inquiryType: initialInquiryType }));
    }
  }, [initialInquiryType]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_DETAILS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyMessage = () => {
    const text = `From: ${formData.name} (${formData.email})
Inquiry: ${formData.inquiryType}

${formData.message}`;
    navigator.clipboard.writeText(text);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const mailto = generateMailtoLink(PERSONAL_DETAILS.email, formData);
    window.location.href = mailto;
    setSubmittedStatus('success');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-100/70 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
          <div className="text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
            Let's Connect
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
            Start a Project or Collaboration
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            I am actively seeking remote job opportunities, freelance projects, and creative collaborations. Feel free to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                Get In Touch Directly
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you have a specific role in mind, need design or web work done, or simply want to connect, I would love to hear from you.
              </p>
            </div>

            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <Mail className="w-4 h-4" /> Direct Email
                </span>
                <span className="text-xs text-slate-500 font-mono">Primary</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white font-mono break-all select-all">
                {PERSONAL_DETAILS.email}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={`mailto:${PERSONAL_DETAILS.email}`}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Email</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_DETAILS.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors group space-y-2 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                  <Linkedin className="w-4 h-4" /> Professional Network
                </span>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors font-display">
                Md. Saiduzzaman Horof on LinkedIn
              </p>
              <p className="text-xs text-slate-500 font-mono">
                {PERSONAL_DETAILS.linkedInDisplay}
              </p>
            </a>

            {/* Key Availability Markers */}
            <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 space-y-3 text-xs text-slate-700 dark:text-slate-300 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>Response Time: Typically within 24 hours</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>Working Modes: Remote Worldwide / Flexible Timezones</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>Engagement Types: Full-Time, Contract, Freelance, Collaboration</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="space-y-2 mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                Send a Structured Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Fill out the details below. Submitting will open your default email app with everything formatted, or you can copy the text directly.
              </p>
            </div>

            {submittedStatus === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Email client opened!</p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400/90 mt-0.5">
                    If your email client didn't launch automatically, click the "Copy Message" button below and paste it to {PERSONAL_DETAILS.email}.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors ${
                      errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 dark:border-slate-800 focus:border-amber-500 focus:ring-amber-500'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-rose-500">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors ${
                      errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 dark:border-slate-800 focus:border-amber-500 focus:ring-amber-500'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-rose-500">{errors.email}</p>}
                </div>
              </div>

              {/* Inquiry Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Inquiry Purpose
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                >
                  <option value="Remote Job Opportunity">Remote Job Opportunity</option>
                  <option value="Freelance Project">Freelance Project</option>
                  <option value="Social Media Management">Social Media Management</option>
                  <option value="Graphic Design">Graphic Design</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Content Writing">Content Writing</option>
                  <option value="Professional Collaboration">Professional Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Message *
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your project, timeline, or position requirements..."
                  className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border rounded-lg text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors ${
                    errors.message ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 dark:border-slate-800 focus:border-amber-500 focus:ring-amber-500'
                  }`}
                ></textarea>
                {errors.message && <p className="text-xs text-rose-500">{errors.message}</p>}
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-all shadow-md shadow-amber-500/15 cursor-pointer inline-flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>

                {formData.name && formData.message && (
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    {copiedMessage ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedMessage ? 'Message Copied!' : 'Copy Formatted Text'}</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
