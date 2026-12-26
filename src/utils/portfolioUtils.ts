import { ProjectItem } from '../data/portfolioData';

export interface ContactFormData {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: {
    name?: string;
    email?: string;
    message?: string;
  };
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: { name?: string; email?: string; message?: string } = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please provide your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters long.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function filterProjects(
  projects: ProjectItem[],
  activeCategory: string,
  searchQuery: string = ''
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory =
      activeCategory === 'all' || project.category === activeCategory;

    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (!trimmedQuery) {
      return matchesCategory;
    }

    const matchesSearch =
      project.title.toLowerCase().includes(trimmedQuery) ||
      project.summary.toLowerCase().includes(trimmedQuery) ||
      project.categoryLabel.toLowerCase().includes(trimmedQuery) ||
      project.toolsUsed.some((tool) => tool.toLowerCase().includes(trimmedQuery));

    return matchesCategory && matchesSearch;
  });
}

export function generateMailtoLink(
  recipient: string,
  data: ContactFormData
): string {
  const subjectText = `[Inquiry: ${data.inquiryType || 'Collaboration'}] from ${data.name || 'Client'}`;
  const bodyText = `Hi Md. Saiduzzaman Horof,

My Name: ${data.name}
Email: ${data.email}
Inquiry Type: ${data.inquiryType}

Message:
${data.message}

Sent via portfolio website.`;

  return `mailto:${recipient}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
}

export function formatResumeSummary(personal: {
  name: string;
  title: string;
  email: string;
  linkedIn: string;
  location: string;
}): string {
  return `========================================
CURRICULUM VITAE SUMMARY
========================================
Name: ${personal.name}
Title: ${personal.title}
Email: ${personal.email}
LinkedIn: ${personal.linkedIn}
Location: ${personal.location}

AREAS OF EXPERTISE:
1. Social Media Management (Strategy, Campaigns, Engagement, Analytics)
2. Graphic Design (Brand Assets, Social Creatives, Marketing Collateral, UI Wireframes)
3. Web Development (Modern Responsive Frontend, React, Tailwind CSS, Clean HTML/CSS)
4. Content Writing (Compelling Copywriting, Articles, Storytelling, SEO Posts)

CORE ATTRIBUTES:
- Fast Learner & Highly Adaptable
- Strong Communication & Time Management
- Creative Problem Solving & Quality Execution
- Seeking Remote Opportunities & Freelance Projects
========================================`;
}
