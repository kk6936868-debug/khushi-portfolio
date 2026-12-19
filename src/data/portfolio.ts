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
  statusLabel: string;
  description: string;
  imageUrl?: string;
  accentStyle: 'plum' | 'rose' | 'ivory';
  mediaPlaceholderUrl: string;
  deliverables: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Khushi Kumari',
  tagline: 'UGC & AI Ad Creator | Content Creator | Sales Executive',
  heroIntro:
    'I craft scroll-stopping brand stories and build smart sales systems that turn viewers into loyal customers.',
  heroImage: '/src/assets/images/hero_creator_portrait_1796821034659.jpg',
  aboutHeading: 'Where creative storytelling meets measurable brand growth.',
  aboutLines: [
    'I am a creative and sales-driven professional who loves making engaging content that feels natural, memorable, and built to convert.',
    'From authentic user-generated video ads and eye-catching AI/CGI visuals to confident client pitching, I bridge creative direction with real revenue results.',
    'On the sales and tech side, I also build automated AI calling agents that help brands qualify leads, follow up faster, and close deals consistently.',
  ],
  contact: {
    email: 'khushi.kumari@example.com',
    instagramHandle: '@khushikumari.creates',
    instagramUrl: 'https://instagram.com/',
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
    id: 'ugc-skincare-slot',
    title: 'Skincare Product Hook & Demo',
    category: 'UGC Videos',
    format: '9:16 Vertical Reel',
    statusLabel: 'Sample Slot 01 · Replace with UGC video link',
    description:
      'Placeholder for a high-converting 30-second skincare testimonial and texture demonstration crafted for paid social.',
    imageUrl: '/src/assets/images/work_ugc_skincare_1796821033606.jpg',
    accentStyle: 'rose',
    mediaPlaceholderUrl: '',
    deliverables: ['3 Hook Variations', 'Natural Voiceover', 'Captions & Cutdowns'],
  },
  {
    id: 'ai-cgi-fragrance-slot',
    title: 'Luxury Fragrance CGI Launch Visual',
    category: 'AI & CGI Ads',
    format: '4:5 Paid Ad Frame',
    statusLabel: 'Sample Slot 02 · Replace with AI/CGI ad link',
    description:
      'Placeholder for an AI-assisted CGI product reveal featuring sculpted silk motion and studio lighting for brand launches.',
    imageUrl: '/src/assets/images/work_ai_cgi_campaign_1796821033060.jpg',
    accentStyle: 'plum',
    mediaPlaceholderUrl: '',
    deliverables: ['AI Visual Direction', '3D Motion Concept', 'Ad Cutdowns'],
  },
  {
    id: 'content-studio-reel-slot',
    title: 'Brand Day-in-the-Life & Desk Story',
    category: 'Content Samples',
    format: 'Instagram Reel / Carousel',
    statusLabel: 'Sample Slot 03 · Replace with social post link',
    description:
      'Placeholder for organic social storytelling showcasing behind-the-scenes creator workflows and brand integrations.',
    imageUrl: '/src/assets/images/work_content_reel_1796821035032.jpg',
    accentStyle: 'ivory',
    mediaPlaceholderUrl: '',
    deliverables: ['Script & Storyboard', 'Color-Graded Reel', 'Cover Frame'],
  },
  {
    id: 'ugc-unboxing-slot',
    title: 'First-Impression Unboxing & Review',
    category: 'UGC Videos',
    format: '9:16 Direct Response',
    statusLabel: 'Sample Slot 04 · Ready for video upload',
    description:
      'Reserved slot for an authentic unboxing and problem-solution ad format tailored for D2C beauty, wellness, or lifestyle brands.',
    accentStyle: 'plum',
    mediaPlaceholderUrl: '',
    deliverables: ['Problem-Solution Script', 'B-Roll Pack', 'CTA End Card'],
  },
  {
    id: 'ai-cgi-concept-slot',
    title: 'Surreal Outdoor Brand Takeover',
    category: 'AI & CGI Ads',
    format: '16:9 / 9:16 Hybrid',
    statusLabel: 'Sample Slot 05 · Ready for AI ad reel',
    description:
      'Reserved slot for mixed-reality CGI billboard or street-level AI ad visuals designed to spark organic shares and brand buzz.',
    accentStyle: 'rose',
    mediaPlaceholderUrl: '',
    deliverables: ['Concept Frames', 'AI Video Composite', 'Sound Design'],
  },
  {
    id: 'content-carousel-slot',
    title: 'Brand Storytelling & AI Sales Case Study',
    category: 'Content Samples',
    format: 'Editorial Deck / Sample',
    statusLabel: 'Sample Slot 06 · Ready for campaign sample',
    description:
      'Reserved slot for content calendars, campaign scripts, or an AI calling agent walkthrough built for client acquisition.',
    accentStyle: 'ivory',
    mediaPlaceholderUrl: '',
    deliverables: ['Content Strategy', 'Pitch Narrative', 'Lead Follow-Up Flow'],
  },
];
