/**
 * Default scoring configuration
 * Balanced weights for B2B SaaS companies
 */

import { ScoringConfig } from './types';

export const defaultConfig: ScoringConfig = {
  firmographic: {
    enabled: true,
    weight: 0.4, // 40% weight
    rules: {
      industryMatch: {
        weight: 0.25,
        targetIndustries: [
          'Technology',
          'Software',
          'SaaS',
          'Financial Services',
          'Healthcare',
        ],
      },
      employeeCountRange: {
        weight: 0.2,
        min: 50,
        max: 5000,
      },
      revenueRange: {
        weight: 0.2,
        min: 1_000_000, // $1M
        max: 100_000_000, // $100M
      },
      techStackMatch: {
        weight: 0.15,
        targetTech: [
          'React',
          'Node.js',
          'TypeScript',
          'AWS',
          'Docker',
          'Kubernetes',
        ],
      },
      fundingStage: {
        weight: 0.2,
        targetStages: ['series_a', 'series_b', 'series_c'],
      },
    },
  },
  behavioral: {
    enabled: true,
    weight: 0.6, // 60% weight (behavior is more indicative of intent)
    rules: {
      emailEngagement: {
        weight: 0.2,
        minOpens: 5,
        minClicks: 2,
      },
      websiteActivity: {
        weight: 0.3,
        minPageViews: 10,
        pricingPageWeight: 20,
        demoRequestWeight: 30,
      },
      productUsage: {
        weight: 0.35,
        trialStartedWeight: 30,
        usageFrequencyWeight: 70,
      },
      contentEngagement: {
        weight: 0.15,
        whitepaperWeight: 15,
        webinarWeight: 20,
      },
    },
  },
  recencyDecay: {
    enabled: true,
    halfLifeDays: 30, // Score decays 50% every 30 days
  },
};

/**
 * Configuration preset for enterprise-focused scoring
 */
export const enterpriseConfig: ScoringConfig = {
  firmographic: {
    enabled: true,
    weight: 0.5,
    rules: {
      industryMatch: {
        weight: 0.2,
        targetIndustries: [
          'Technology',
          'Financial Services',
          'Healthcare',
          'Manufacturing',
          'Retail',
        ],
      },
      employeeCountRange: {
        weight: 0.3,
        min: 500,
        max: 50000,
      },
      revenueRange: {
        weight: 0.3,
        min: 10_000_000,
        max: 1_000_000_000,
      },
      techStackMatch: {
        weight: 0.1,
        targetTech: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'],
      },
      fundingStage: {
        weight: 0.1,
        targetStages: ['series_c', 'public'],
      },
    },
  },
  behavioral: {
    enabled: true,
    weight: 0.5,
    rules: {
      emailEngagement: {
        weight: 0.15,
        minOpens: 3,
        minClicks: 1,
      },
      websiteActivity: {
        weight: 0.25,
        minPageViews: 15,
        pricingPageWeight: 15,
        demoRequestWeight: 40,
      },
      productUsage: {
        weight: 0.45,
        trialStartedWeight: 40,
        usageFrequencyWeight: 60,
      },
      contentEngagement: {
        weight: 0.15,
        whitepaperWeight: 20,
        webinarWeight: 25,
      },
    },
  },
  recencyDecay: {
    enabled: true,
    halfLifeDays: 45,
  },
};

/**
 * Configuration preset for SMB-focused scoring
 */
export const smbConfig: ScoringConfig = {
  firmographic: {
    enabled: true,
    weight: 0.3,
    rules: {
      industryMatch: {
        weight: 0.3,
        targetIndustries: [
          'Technology',
          'Professional Services',
          'Consulting',
          'Marketing',
          'E-commerce',
        ],
      },
      employeeCountRange: {
        weight: 0.25,
        min: 5,
        max: 200,
      },
      revenueRange: {
        weight: 0.25,
        min: 100_000,
        max: 10_000_000,
      },
      techStackMatch: {
        weight: 0.1,
        targetTech: ['Shopify', 'WordPress', 'Stripe', 'Mailchimp'],
      },
      fundingStage: {
        weight: 0.1,
        targetStages: ['bootstrap', 'seed'],
      },
    },
  },
  behavioral: {
    enabled: true,
    weight: 0.7,
    rules: {
      emailEngagement: {
        weight: 0.25,
        minOpens: 3,
        minClicks: 1,
      },
      websiteActivity: {
        weight: 0.35,
        minPageViews: 5,
        pricingPageWeight: 25,
        demoRequestWeight: 30,
      },
      productUsage: {
        weight: 0.25,
        trialStartedWeight: 40,
        usageFrequencyWeight: 60,
      },
      contentEngagement: {
        weight: 0.15,
        whitepaperWeight: 10,
        webinarWeight: 15,
      },
    },
  },
  recencyDecay: {
    enabled: true,
    halfLifeDays: 21,
  },
};
