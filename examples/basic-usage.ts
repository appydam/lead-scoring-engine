/**
 * Basic usage example for Lead Scoring Engine
 */

import {
  LeadScoringEngine,
  Lead,
  defaultConfig,
  enterpriseConfig,
  smbConfig,
} from '../src';

// Create a sample lead
const sampleLead: Lead = {
  id: 'lead-001',
  firmographic: {
    companyName: 'Acme Corp',
    industry: 'Technology',
    employeeCount: 250,
    annualRevenue: 15_000_000,
    location: {
      country: 'USA',
      region: 'California',
    },
    techStack: ['React', 'Node.js', 'AWS', 'Docker'],
    fundingStage: 'series_a',
    foundedYear: 2018,
  },
  behavioral: {
    emailEngagement: {
      opensCount: 12,
      clicksCount: 5,
      repliesCount: 2,
      lastEngaged: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    },
    websiteActivity: {
      pageViews: 45,
      sessionCount: 8,
      avgSessionDuration: 180, // 3 minutes
      pricingPageVisits: 3,
      demoRequests: 1,
      lastVisit: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    },
    productUsage: {
      trialStarted: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
      featuresUsed: ['dashboard', 'analytics', 'reporting', 'api'],
      activeUsers: 5,
      usageFrequency: 'daily',
    },
    contentEngagement: {
      blogPostsRead: 8,
      whitepaperDownloads: 2,
      webinarsAttended: 1,
    },
  },
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
  lastUpdated: new Date(),
};

// Example 1: Score with default config (B2B SaaS)
console.log('=== Example 1: Default Config (B2B SaaS) ===');
const engine = new LeadScoringEngine(defaultConfig);
const score = engine.score(sampleLead);

console.log(`\nLead: ${score.companyName} (${score.leadId})`);
console.log(`Total Score: ${score.totalScore}/100 (Grade: ${score.grade})`);
console.log(`  - Firmographic: ${score.firmographicScore}/100`);
console.log(`  - Behavioral: ${score.behavioralScore}/100`);

console.log('\nFirmographic Breakdown:');
Object.entries(score.breakdown.firmographic).forEach(([key, value]) => {
  console.log(
    `  ${key}: ${value.score.toFixed(1)} (weight: ${value.weight}, contribution: ${value.contribution.toFixed(1)})`
  );
});

console.log('\nBehavioral Breakdown:');
Object.entries(score.breakdown.behavioral).forEach(([key, value]) => {
  console.log(
    `  ${key}: ${value.score.toFixed(1)} (weight: ${value.weight}, contribution: ${value.contribution.toFixed(1)})`
  );
});

// Example 2: Score with enterprise config
console.log('\n\n=== Example 2: Enterprise Config ===');
const enterpriseEngine = new LeadScoringEngine(enterpriseConfig);
const enterpriseScore = enterpriseEngine.score(sampleLead);

console.log(`Total Score: ${enterpriseScore.totalScore}/100 (Grade: ${enterpriseScore.grade})`);

// Example 3: Score with SMB config
console.log('\n\n=== Example 3: SMB Config ===');
const smbEngine = new LeadScoringEngine(smbConfig);
const smbScore = smbEngine.score(sampleLead);

console.log(`Total Score: ${smbScore.totalScore}/100 (Grade: ${smbScore.grade})`);

// Example 4: Batch scoring
console.log('\n\n=== Example 4: Batch Scoring ===');
const leads: Lead[] = [
  sampleLead,
  {
    ...sampleLead,
    id: 'lead-002',
    firmographic: { ...sampleLead.firmographic, companyName: 'Beta Inc' },
  },
  {
    ...sampleLead,
    id: 'lead-003',
    firmographic: { ...sampleLead.firmographic, companyName: 'Gamma LLC' },
  },
];

const batchScores = engine.scoreBatch(leads);
batchScores.forEach((s) => {
  console.log(`${s.companyName}: ${s.totalScore}/100 (${s.grade})`);
});

// Example 5: Score with threshold
console.log('\n\n=== Example 5: Score with Threshold (min 70) ===');
const highQualityScore = engine.scoreWithThreshold(sampleLead, 70);
if (highQualityScore) {
  console.log(`✓ Lead qualifies! Score: ${highQualityScore.totalScore}/100`);
} else {
  console.log('✗ Lead does not meet minimum threshold');
}

// Example 6: Custom configuration
console.log('\n\n=== Example 6: Custom Configuration ===');
const customEngine = new LeadScoringEngine({
  firmographic: {
    enabled: true,
    weight: 0.5,
    rules: {
      industryMatch: {
        weight: 0.4,
        targetIndustries: ['Technology', 'SaaS'],
      },
      employeeCountRange: {
        weight: 0.3,
        min: 100,
        max: 1000,
      },
      revenueRange: {
        weight: 0.3,
        min: 5_000_000,
        max: 50_000_000,
      },
    },
  },
  behavioral: {
    enabled: true,
    weight: 0.5,
    rules: {
      productUsage: {
        weight: 0.6,
        trialStartedWeight: 40,
        usageFrequencyWeight: 60,
      },
      websiteActivity: {
        weight: 0.4,
        minPageViews: 20,
        pricingPageWeight: 25,
        demoRequestWeight: 35,
      },
    },
  },
  recencyDecay: {
    enabled: true,
    halfLifeDays: 20,
  },
});

const customScore = customEngine.score(sampleLead);
console.log(`Custom Score: ${customScore.totalScore}/100 (Grade: ${customScore.grade})`);
