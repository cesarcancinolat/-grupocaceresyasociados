export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  mockupDescription: string;
  realDescription: string;
  badge?: string;
  details: {
    highlights: string[];
    scope: string[];
    targetAudience: string;
  };
}

export interface InterestLink {
  id: string;
  name: string;
  logo: string;
  url: string;
  description: string;
  department: string;
}

export interface HeroSlide {
  id: number;
  titleLight: string;
  titleBold: string;
  description: string;
  ctaText: string;
  ctaAction: 'services' | 'contact' | 'about';
  image: string;
  localFallback?: string;
  brandLogo?: string;
  brandAlt?: string;
  brandTag?: string;
}
