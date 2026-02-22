/**
 * Lead Scoring Engine - Type Definitions
 */

export interface FirmographicData {
  companyName: string;
  industry?: string;
  employeeCount?: number;
  annualRevenue?: number; // in USD
  location?: {
    country: string;
    region?: string;
  };
  techStack?: string[]; // Technologies used
  fundingStage?: 'bootstrap' | 'seed' | 'series_a' | 'series_b' | 'series_c' | 'public';
  foundedYear?: number;
}

export interface BehavioralData {
  emailEngagement?: {
    opensCount: number;
    clicksCount: number;
    repliesCount: number;
    lastEngaged?: Date;
  };
  websiteActivity?: {
    pageViews: number;
    sessionCount: number;
    avgSessionDuration: number; // in seconds
    pricingPageVisits: number;
    demoRequests: number;
    lastVisit?: Date;
  };
  productUsage?: {
    trialStarted?: Date;
    featuresUsed: string[];
    activeUsers: number;
    usageFrequency: 'daily' | 'weekly' | 'monthly' | 'rarely';
  };
  contentEngagement?: {
    blogPostsRead: number;
    whitepaperDownloads: number;
    webinarsAttended: number;
  };
}

export interface ScoringConfig {
  firmographic: {
    enabled: boolean;
    weight: number; // 0-1
    rules: {
      industryMatch?: {
        weight: number;
        targetIndustries: string[];
      };
      employeeCountRange?: {
        weight: number;
        min: number;
        max: number;
      };
      revenueRange?: {
        weight: number;
        min: number;
        max: number;
      };
      techStackMatch?: {
        weight: number;
        targetTech: string[];
      };
      fundingStage?: {
        weight: number;
        targetStages: string[];
      };
    };
  };
  behavioral: {
    enabled: boolean;
    weight: number; // 0-1
    rules: {
      emailEngagement?: {
        weight: number;
        minOpens?: number;
        minClicks?: number;
      };
      websiteActivity?: {
        weight: number;
        minPageViews?: number;
        pricingPageWeight?: number;
        demoRequestWeight?: number;
      };
      productUsage?: {
        weight: number;
        trialStartedWeight?: number;
        usageFrequencyWeight?: number;
      };
      contentEngagement?: {
        weight: number;
        whitepaperWeight?: number;
        webinarWeight?: number;
      };
    };
  };
  recencyDecay?: {
    enabled: boolean;
    halfLifeDays: number; // How many days until score decays by 50%
  };
}

export interface LeadScore {
  leadId: string;
  companyName: string;
  totalScore: number; // 0-100
  firmographicScore: number; // 0-100
  behavioralScore: number; // 0-100
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  breakdown: {
    firmographic: {
      [key: string]: {
        score: number;
        weight: number;
        contribution: number;
      };
    };
    behavioral: {
      [key: string]: {
        score: number;
        weight: number;
        contribution: number;
      };
    };
  };
  scoredAt: Date;
  metadata?: {
    [key: string]: unknown;
  };
}

export interface Lead {
  id: string;
  firmographic: FirmographicData;
  behavioral: BehavioralData;
  createdAt: Date;
  lastUpdated: Date;
}
