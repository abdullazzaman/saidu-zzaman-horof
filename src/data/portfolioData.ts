export interface ServicePillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  skillsAndTools: string[];
  processStep: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'social-media' | 'graphic-design' | 'web-development' | 'content-writing';
  categoryLabel: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  toolsUsed: string[];
  accentColor: string;
  year: string;
  featured: boolean;
}

export interface SoftSkill {
  title: string;
  description: string;
  icon: string;
}

export interface CoreValue {
  title: string;
  subtitle: string;
  description: string;
}

export const PERSONAL_DETAILS = {
  name: "Md. Saiduzzaman Horof",
  shortName: "Saiduzzaman",
  title: "Aspiring Digital Professional & Creative Specialist",
  tagline: "Bridging Creative Design, Social Media Strategy, Web Development & Compelling Content",
  profilePhoto: "/assets/aistudio/ChatGPT_Image_Nov_6__2026__08_05_03_PM_57f243b4.jpg",
  email: "saiduzzamanhorof123@gmail.com",
  linkedIn: "https://www.linkedin.com/in/saidu-zzaman-horof-0aa040420",
  linkedInDisplay: "linkedin.com/in/saidu-zzaman-horof",
  location: "Available Worldwide (Remote)",
  status: "Available for Remote Roles & Freelance Projects",
  bioParagraphs: [
    "I am a creative, motivated, and detail-oriented aspiring digital professional with a strong interest in Social Media Management, Graphic Design, Web Development, and Content Writing.",
    "Passionate about creating engaging digital content, designing visually appealing graphics, developing user-friendly websites, and managing social media platforms effectively.",
    "As a quick learner with strong communication, creativity, time management, and problem-solving skills, I enjoy exploring new technologies, refining creative ideas, and collaborating with forward-thinking teams to drive genuine business growth."
  ],
  quote: "I believe in continuous learning, creativity, professionalism, and delivering quality work that stands out."
};

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Continuous Learning",
    subtitle: "Always curious & adaptive",
    description: "Technology and digital trends evolve daily. I actively learn new tools, design principles, and engineering practices to remain ahead."
  },
  {
    title: "Creativity & Craft",
    subtitle: "Aesthetic with intent",
    description: "Every visual asset, layout, and written line is crafted with intentional hierarchy, distinct brand voice, and visual elegance."
  },
  {
    title: "Professionalism & Rigor",
    subtitle: "Dependable execution",
    description: "Clear communication, transparent progress, and strict respect for project deadlines and brand specifications."
  },
  {
    title: "Quality Delivery",
    subtitle: "Measurable impact",
    description: "Delivering solutions that don't just look good, but drive real engagement, user delight, and tangible outcomes."
  }
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    title: "Quick Learner",
    description: "Rapidly absorb new frameworks, design standards, and social media tools with minimal ramp-up time.",
    icon: "Zap"
  },
  {
    title: "Strong Communication",
    description: "Express ideas with clarity in cross-functional teams, remote syncs, and client interactions.",
    icon: "MessageSquare"
  },
  {
    title: "Time Management",
    description: "Efficiently prioritize tasks, meet tight deadlines, and balance multiple creative streams smoothly.",
    icon: "Clock"
  },
  {
    title: "Creative Problem Solving",
    description: "Approach complex challenges with fresh angles, inventive concepts, and practical, actionable fixes.",
    icon: "Lightbulb"
  }
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "social-media",
    title: "Social Media Management",
    tagline: "Build engaged communities and elevate brand visibility",
    description: "Strategic content planning, cohesive aesthetic storytelling, and data-backed posting workflows to amplify reach and retain loyal audiences.",
    iconName: "Share2",
    deliverables: [
      "Content calendar scheduling & planning",
      "Audience engagement & community management",
      "Trend analysis, viral formats & hashtag research",
      "Cross-platform campaign execution (LinkedIn, IG, Facebook)",
      "Performance metrics & monthly growth reporting"
    ],
    skillsAndTools: ["Social Strategy", "Meta Business Suite", "LinkedIn Growth", "Canva Pro", "Content Calendars", "Audience Analytics"],
    processStep: "Audience Analysis → Content Matrix → Visual Post Creation → Community Interaction → Growth Review"
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    tagline: "Visually stunning brand identities and digital marketing graphics",
    description: "Striking graphics designed with meticulous typography, balanced contrast, and memorable visual language that captivate viewers instantly.",
    iconName: "Palette",
    deliverables: [
      "High-impact social media creatives & carousels",
      "Brand identity assets, logos & styleguides",
      "Digital advertising banners & promotional flyers",
      "Modern UI/UX wireframes & layout mockups",
      "Custom presentation decks & visual infographics"
    ],
    skillsAndTools: ["Visual Hierarchy", "Color Harmony", "Typography", "Figma", "Photoshop", "Brand Systems", "Vector Art"],
    processStep: "Brief & Moodboard → Conceptual Sketches → Vector & Raster Refinement → Export Optimization"
  },
  {
    id: "web-development",
    title: "Web Development",
    tagline: "Responsive, modern, and high-performance web experiences",
    description: "Clean, responsive frontend websites built with modern technologies. Focused on fast load times, intuitive navigation, and sleek aesthetics.",
    iconName: "Code2",
    deliverables: [
      "Responsive portfolio & business websites",
      "Modern React / TypeScript user interfaces",
      "Tailwind CSS custom styling & animations",
      "Cross-browser & mobile-first optimization",
      "SEO-friendly semantic HTML markup"
    ],
    skillsAndTools: ["React", "TypeScript", "Tailwind CSS", "HTML5 & Modern CSS", "JavaScript (ESNext)", "Vite", "Git & GitHub"],
    processStep: "Architecture & Wireframing → Component Development → Responsive Tuning → Performance Audit"
  },
  {
    id: "content-writing",
    title: "Content Writing",
    tagline: "Clear, persuasive, and SEO-optimized digital copywriting",
    description: "Persuasive copy and informative articles that resonate with target readers, convey key value propositions, and inspire action.",
    iconName: "FileText",
    deliverables: [
      "Compelling social media captions & hooks",
      "SEO-optimized blog posts & thought leadership",
      "Landing page copy & brand value statements",
      "Email newsletters & promotional copy",
      "Creative storytelling & brand voice guidelines"
    ],
    skillsAndTools: ["Copywriting", "SEO Content", "Audience Research", "Headline Crafting", "Storytelling", "Proofreading & Editing"],
    processStep: "Topic & Keyword Research → Outline & Hook Strategy → Draft Crafting → Editorial Polish"
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "auracraft-social",
    title: "AuraCraft Digital Brand & Social Launch",
    category: "social-media",
    categoryLabel: "Social Media Management",
    tagline: "Holistic 30-day social launch strategy with custom visual assets",
    summary: "Devised an end-to-end multi-platform content strategy and visual aesthetic for a lifestyle startup, establishing brand presence and driving early community engagement.",
    challenge: "The brand lacked cohesive visual identity across platforms, suffering from inconsistent posting frequency and low organic interaction.",
    solution: "Built a unified 30-day content calendar, created 20+ bespoke visual templates, designed carousel storytelling posts, and implemented an active daily community interaction routine.",
    results: [
      "+185% increase in organic profile impressions within 4 weeks",
      "Average post engagement rate rose from 1.2% to 4.9%",
      "Consistent 5-day/week publishing cadence with zero missed drops"
    ],
    toolsUsed: ["Meta Suite", "Canva Pro", "Photoshop", "Content Calendars", "Hashtag Analytics"],
    accentColor: "#F59E0B",
    year: "2026",
    featured: true
  },
  {
    id: "novatech-web",
    title: "NovaTech Modern Web Experience",
    category: "web-development",
    categoryLabel: "Web Development",
    tagline: "High-performance responsive web interface with clean UI architecture",
    summary: "A sleek, responsive web presence created to showcase digital services with modern typography, smooth micro-interactions, and accessible controls.",
    challenge: "Deliver a premium desktop and mobile experience that achieves instant page loads without clutter or layout shifts.",
    solution: "Engineered with modern React and Tailwind CSS, utilizing semantic HTML, lazy loading, and fluid typography with zero external layout bloat.",
    results: [
      "99/100 Lighthouse Performance score",
      "100% responsive fluid layout across all viewport breakpoints",
      "Flawless dark and light theme switching"
    ],
    toolsUsed: ["React", "TypeScript", "Tailwind CSS", "Vite", "Responsive Design"],
    accentColor: "#3B82F6",
    year: "2026",
    featured: true
  },
  {
    id: "lumina-visual-kit",
    title: "Lumina Brand Identity & Marketing Kit",
    category: "graphic-design",
    categoryLabel: "Graphic Design",
    tagline: "Comprehensive digital marketing collateral and visual identity package",
    summary: "A complete graphic design suite including promotional banners, social media templates, typography hierarchy, and branded marketing flyers.",
    challenge: "Establish a distinct, premium visual tone that cuts through crowded social feeds while remaining versatile across print and digital media.",
    solution: "Developed an elegant palette, custom vector layout guidelines, and standardized banner dimensions tailored for LinkedIn, Facebook, and Instagram.",
    results: [
      "Delivered 18+ modular digital banner variations and social templates",
      "Clear color hierarchy and vector assets ready for web and print",
      "Praised for modern aesthetics and clean typography"
    ],
    toolsUsed: ["Figma", "Adobe Illustrator", "Color Theory", "Vector Systems"],
    accentColor: "#EC4899",
    year: "2026",
    featured: true
  },
  {
    id: "echopulse-writing",
    title: "EchoPulse Thought Leadership Series",
    category: "content-writing",
    categoryLabel: "Content Writing",
    tagline: "Engaging 6-part digital strategy and remote collaboration article series",
    summary: "Researched and wrote a series of actionable, well-structured articles on remote digital productivity and modern creative workflows.",
    challenge: "Complex digital concepts often feel dry or overwhelming. The goal was to write scannable, practical, and highly engaging pieces.",
    solution: "Crafted compelling hooks, used conversational yet professional tone, organized key takeaways with bold subheads, and integrated practical tips.",
    results: [
      "Average reader dwell time exceeded 4.5 minutes",
      "Top-tier engagement with readers bookmarking and sharing insights",
      "Optimized for organic search intent without keyword stuffing"
    ],
    toolsUsed: ["SEO Research", "Copywriting", "Editorial Design", "Markdown"],
    accentColor: "#10B981",
    year: "2026",
    featured: true
  },
  {
    id: "vanguard-growth",
    title: "Vanguard Multi-Channel Content Matrix",
    category: "social-media",
    categoryLabel: "Social Media Management",
    tagline: "Cross-platform audience growth system and weekly analytics reporting",
    summary: "Designed a systematic content curation workflow that balances educational value, promotional highlights, and interactive polls.",
    challenge: "Audience growth had plateaued due to repetitive content formats.",
    solution: "Introduced high-value educational carousels, weekly question prompts, and systematic performance reviews to continually refine formats.",
    results: [
      "+220% follower acceleration over two months",
      "Doubled comment and share ratios across major posts",
      "Detailed weekly KPI tracking for data-driven decisions"
    ],
    toolsUsed: ["LinkedIn Analytics", "Content Strategy", "Canva", "Audience Research"],
    accentColor: "#8B5CF6",
    year: "2026",
    featured: false
  },
  {
    id: "nexus-copy-design",
    title: "Nexus Digital Agency Copy & Web Redesign",
    category: "content-writing",
    categoryLabel: "Content & Web Synergy",
    tagline: "High-converting value proposition copy and landing page redesign",
    summary: "Combined crisp copywriting with clean modern web layouts to communicate agency services clearly and guide visitors directly into inquiries.",
    challenge: "The original site was wordy, lacked visual hierarchy, and experienced high bounce rates.",
    solution: "Rewrote all core headline copy into concise benefit-driven statements and paired it with a clean, modern card layout.",
    results: [
      "Bounce rate decreased by 34%",
      "Contact form submissions increased significantly",
      "Seamless communication of 4 distinct service offerings"
    ],
    toolsUsed: ["Conversion Copywriting", "Figma", "HTML/CSS", "UX Architecture"],
    accentColor: "#06B6D4",
    year: "2026",
    featured: false
  }
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discover & Understand",
    description: "Deep dive into project goals, target audience demographics, competitive landscape, and brand voice requirements."
  },
  {
    step: "02",
    title: "Strategize & Concept",
    description: "Brainstorm creative angles, outline content roadmaps, build wireframes, and establish aesthetic moodboards."
  },
  {
    step: "03",
    title: "Craft & Execute",
    description: "Design high-fidelity visuals, code clean responsive interfaces, and write engaging copy with precision."
  },
  {
    step: "04",
    title: "Refine & Deliver",
    description: "Rigorous quality checks, client feedback integration, performance review, and seamless launch."
  }
];
