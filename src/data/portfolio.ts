export type ProjectCategory = 'All' | 'UGC Videos' | 'AI & CGI Ads' | 'Content Samples';

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  techHighlight?: string;
  iconName: 'video' | 'sparkles' | 'camera' | 'briefcase';
}

export interface ProjectSlot {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  format: string;
  description: string;
  imageUrl?: string;
  accentStyle: 'plum' | 'rose' | 'ivory';
  deliverables: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Khushi Kumari',
  tagline: 'UGC & AI Ad Creator | Content Creator | Sales Executive',
  heroIntro:
    'I craft scroll-stopping brand stories and build smart sales systems that turn viewers into loyal customers.',
  heroImage: '/assets/aistudio/IMG_20261219_160701_0d2d0c8d.jpg',
  aboutHeading: 'Where creative storytelling meets measurable brand growth.',
  aboutLines: [
    'I am a creative and sales-driven professional who loves making engaging content that feels natural, memorable, and built to convert.',
    'From authentic user-generated video ads and eye-catching AI/CGI visuals to confident client pitching, I bridge creative direction with real revenue results.',
    'On the sales and tech side, I also build automated AI calling agents that help brands qualify leads, follow up faster, and close deals consistently.',
  ],
  contact: {
    phone: '7061952551',
    email: 'kk6936868@gmail.com',
    instagramHandle: '@khushiithakuurr',
    instagramUrl: 'https://www.instagram.com/khushiithakuurr?bqrl=MWJwNjhjZjFhdXJ1Yg==',
    locationNote: 'Available for brand collaborations, ad campaigns, and sales partnerships.',
  },
};

export const SKILLS: SkillItem[] = [
  {
    id: 'ugc-ads',
    title: 'UGC Ads',
    description:
      'Creating authentic, user-generated style ads that feel relatable, hold attention in the first three seconds, and connect naturally with audiences.',
    iconName: 'video',
  },
  {
    id: 'ai-cgi-ads',
    title: 'AI / CGI Ads',
    description:
      'Making eye-catching, studio-grade ads using modern AI and CGI tools to help products stand out cleanly across crowded social feeds.',
    iconName: 'sparkles',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description:
      'Producing engaging short-form videos, visual reels, and storytelling campaigns tailored for social media channels and growing consumer brands.',
    iconName: 'camera',
  },
  {
    id: 'sales-executive',
    title: 'Sales Executive',
    description:
      'Pitching brand partnerships, handling client conversations with clarity, and closing deals confidently from first outreach to signed scope.',
    techHighlight: 'Tech & Sales Skill: Building automated AI calling agents for outreach & lead qualification.',
    iconName: 'briefcase',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'UGC Videos',
  'AI & CGI Ads',
  'Content Samples',
];

export const WORK_SLOTS: ProjectSlot[] = [
  {
    id: 'ugc-unboxing-slot',
    title: 'First-Impression Unboxing & Review',
    category: 'UGC Videos',
    format: '9:16 Direct Response',
    description:
      'An authentic unboxing and problem-solution ad format tailored for D2C beauty, wellness, or lifestyle brands.',
    accentStyle: 'plum',
    deliverables: ['Problem-Solution Script', 'B-Roll Pack', 'CTA End Card'],
  },
  {
    id: 'ai-cgi-concept-slot',
    title: 'Surreal Outdoor Brand Takeover',
    category: 'AI & CGI Ads',
    format: '16:9 / 9:16 Hybrid',
    description:
      'Mixed-reality CGI billboard and street-level AI ad visuals designed to spark organic shares and brand buzz.',
    accentStyle: 'rose',
    deliverables: ['Concept Frames', 'AI Video Composite', 'Sound Design'],
  },
  {
    id: 'content-carousel-slot',
    title: 'Brand Storytelling & AI Sales Case Study',
    category: 'Content Samples',
    format: 'Editorial Deck / Sample',
    description:
      'Content calendars, campaign scripts, and an AI calling agent walkthrough built for client acquisition.',
    accentStyle: 'ivory',
    deliverables: ['Content Strategy', 'Pitch Narrative', 'Lead Follow-Up Flow'],
  },
];
