# Lead Scoring Engine 🎯

AI-powered lead scoring engine that combines **firmographic** and **behavioral** signals to identify high-quality leads.

## Features

- ✅ **Firmographic Scoring** - Score leads based on company characteristics (industry, size, revenue, tech stack, funding)
- ✅ **Behavioral Scoring** - Score leads based on engagement (email, website, product usage, content)
- ✅ **Flexible Configuration** - Customize scoring rules and weights for your business
- ✅ **Preset Configurations** - Ready-to-use configs for B2B SaaS, Enterprise, and SMB
- ✅ **Recency Decay** - Automatically decay scores based on activity age
- ✅ **Batch Processing** - Score multiple leads efficiently
- ✅ **TypeScript Support** - Fully typed for great developer experience
- ✅ **Transparent Scoring** - Detailed breakdown of score components

## Installation

```bash
npm install lead-scoring-engine
```

## Quick Start

```typescript
import { LeadScoringEngine, defaultConfig, Lead } from 'lead-scoring-engine';

// Initialize the engine with default config (B2B SaaS)
const engine = new LeadScoringEngine(defaultConfig);

// Create a lead
const lead: Lead = {
  id: 'lead-001',
  firmographic: {
    companyName: 'Acme Corp',
    industry: 'Technology',
    employeeCount: 250,
    annualRevenue: 15_000_000,
    techStack: ['React', 'Node.js', 'AWS'],
    fundingStage: 'series_a',
  },
  behavioral: {
    emailEngagement: {
      opensCount: 12,
      clicksCount: 5,
      repliesCount: 2,
      lastEngaged: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    websiteActivity: {
      pageViews: 45,
      sessionCount: 8,
      avgSessionDuration: 180,
      pricingPageVisits: 3,
      demoRequests: 1,
    },
    productUsage: {
      trialStarted: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      featuresUsed: ['dashboard', 'analytics', 'api'],
      activeUsers: 5,
      usageFrequency: 'daily',
    },
  },
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  lastUpdated: new Date(),
};

// Score the lead
const score = engine.score(lead);

console.log(`Score: ${score.totalScore}/100 (Grade: ${score.grade})`);
console.log(`Firmographic: ${score.firmographicScore}/100`);
console.log(`Behavioral: ${score.behavioralScore}/100`);
```

Output:
```
Score: 78.5/100 (Grade: B)
Firmographic: 82.3/100
Behavioral: 76.1/100
```

## Configuration Presets

### Default Config (B2B SaaS)
Balanced scoring for B2B SaaS companies:
- **Firmographic weight:** 40%
- **Behavioral weight:** 60%
- **Target:** Mid-market SaaS companies

```typescript
import { defaultConfig } from 'lead-scoring-engine';
const engine = new LeadScoringEngine(defaultConfig);
```

### Enterprise Config
Optimized for enterprise sales:
- **Firmographic weight:** 50%
- **Behavioral weight:** 50%
- **Target:** Large companies (500-50,000 employees, $10M-$1B revenue)

```typescript
import { enterpriseConfig } from 'lead-scoring-engine';
const engine = new LeadScoringEngine(enterpriseConfig);
```

### SMB Config
Optimized for small/medium business:
- **Firmographic weight:** 30%
- **Behavioral weight:** 70%
- **Target:** Small companies (5-200 employees, $100K-$10M revenue)

```typescript
import { smbConfig } from 'lead-scoring-engine';
const engine = new LeadScoringEngine(smbConfig);
```

## Firmographic Signals

Score leads based on company characteristics:

| Signal | Description | Example Use Case |
|--------|-------------|------------------|
| **Industry Match** | Match target industries | Focus on SaaS, FinTech, Healthcare |
| **Employee Count** | Company size range | Target mid-market (100-1000 employees) |
| **Annual Revenue** | Revenue range | Target $5M-$50M ARR companies |
| **Tech Stack** | Technologies used | Target companies using React, AWS |
| **Funding Stage** | Investment round | Focus on Series A/B companies |

## Behavioral Signals

Score leads based on engagement and activity:

| Signal | Description | Indicators |
|--------|-------------|------------|
| **Email Engagement** | Email opens, clicks, replies | High opens + clicks = strong interest |
| **Website Activity** | Page views, sessions, pricing visits | Pricing page visits = buying intent |
| **Product Usage** | Trial status, features used, frequency | Daily usage = high engagement |
| **Content Engagement** | Blog reads, downloads, webinars | Whitepaper downloads = education phase |

## Scoring Breakdown

Every score includes a detailed breakdown:

```typescript
const score = engine.score(lead);

console.log(score.breakdown.firmographic);
// {
//   industryMatch: { score: 100, weight: 0.25, contribution: 25 },
//   employeeCount: { score: 85, weight: 0.2, contribution: 17 },
//   revenue: { score: 90, weight: 0.2, contribution: 18 },
//   techStack: { score: 75, weight: 0.15, contribution: 11.25 },
//   fundingStage: { score: 100, weight: 0.2, contribution: 20 }
// }

console.log(score.breakdown.behavioral);
// {
//   emailEngagement: { score: 82, weight: 0.2, contribution: 16.4 },
//   websiteActivity: { score: 78, weight: 0.3, contribution: 23.4 },
//   productUsage: { score: 91, weight: 0.35, contribution: 31.85 },
//   contentEngagement: { score: 65, weight: 0.15, contribution: 9.75 }
// }
```

## Custom Configuration

Create custom scoring rules for your specific needs:

```typescript
const customConfig = {
  firmographic: {
    enabled: true,
    weight: 0.5, // 50% weight
    rules: {
      industryMatch: {
        weight: 0.4,
        targetIndustries: ['FinTech', 'Healthcare', 'Insurance'],
      },
      employeeCountRange: {
        weight: 0.3,
        min: 200,
        max: 2000,
      },
      revenueRange: {
        weight: 0.3,
        min: 10_000_000,
        max: 100_000_000,
      },
    },
  },
  behavioral: {
    enabled: true,
    weight: 0.5, // 50% weight
    rules: {
      productUsage: {
        weight: 0.5, // Prioritize product usage
        trialStartedWeight: 40,
        usageFrequencyWeight: 60,
      },
      websiteActivity: {
        weight: 0.3,
        minPageViews: 15,
        pricingPageWeight: 30,
        demoRequestWeight: 40,
      },
      emailEngagement: {
        weight: 0.2,
        minOpens: 5,
        minClicks: 2,
      },
    },
  },
  recencyDecay: {
    enabled: true,
    halfLifeDays: 25, // Score decays 50% every 25 days
  },
};

const engine = new LeadScoringEngine(customConfig);
```

## Recency Decay

Automatically decay scores based on how long ago the activity occurred:

```typescript
const config = {
  // ... other config
  recencyDecay: {
    enabled: true,
    halfLifeDays: 30, // Score decays 50% every 30 days
  },
};
```

**Example:**
- Activity today: 100% of score
- Activity 30 days ago: 50% of score
- Activity 60 days ago: 25% of score
- Activity 90 days ago: 12.5% of score

## Batch Processing

Score multiple leads efficiently:

```typescript
const leads: Lead[] = [lead1, lead2, lead3];
const scores = engine.scoreBatch(leads);

scores.forEach((score) => {
  console.log(`${score.companyName}: ${score.totalScore}/100 (${score.grade})`);
});
```

## Threshold Filtering

Only get scores that meet a minimum threshold:

```typescript
const highQualityScore = engine.scoreWithThreshold(lead, 75);

if (highQualityScore) {
  console.log(`✓ High quality lead! Score: ${highQualityScore.totalScore}/100`);
} else {
  console.log('✗ Lead below threshold');
}
```

## Grading System

Leads are automatically assigned letter grades:

| Grade | Score Range | Recommendation |
|-------|-------------|----------------|
| **A** | 90-100 | Hot lead - prioritize immediately |
| **B** | 75-89 | Strong lead - follow up soon |
| **C** | 60-74 | Warm lead - nurture |
| **D** | 45-59 | Cold lead - long-term nurture |
| **F** | 0-44 | Poor fit - consider disqualifying |

## API Reference

### `LeadScoringEngine`

#### `constructor(config: ScoringConfig)`
Create a new scoring engine with the given configuration.

#### `score(lead: Lead): LeadScore`
Score a single lead.

#### `scoreBatch(leads: Lead[]): LeadScore[]`
Score multiple leads in batch.

#### `scoreWithThreshold(lead: Lead, minScore: number): LeadScore | null`
Score a lead and return null if it doesn't meet the minimum threshold.

#### `getConfig(): ScoringConfig`
Get the current configuration.

#### `updateConfig(config: Partial<ScoringConfig>): void`
Update the configuration.

## Use Cases

### 1. Lead Qualification
Automatically score incoming leads to prioritize sales outreach:

```typescript
const incomingLeads = await getLeadsFromCRM();
const scores = engine.scoreBatch(incomingLeads);

const hotLeads = scores.filter(s => s.grade === 'A' || s.grade === 'B');
await assignToSalesReps(hotLeads);
```

### 2. Marketing Attribution
Understand which campaigns generate high-quality leads:

```typescript
const campaignLeads = await getLeadsByCampaign('webinar-2024-q1');
const avgScore = campaignLeads.reduce((sum, l) => sum + l.totalScore, 0) / campaignLeads.length;

console.log(`Campaign average score: ${avgScore}/100`);
```

### 3. Lead Nurturing
Segment leads for different nurture tracks:

```typescript
const score = engine.score(lead);

if (score.grade === 'A' || score.grade === 'B') {
  await enrollInFastTrackNurture(lead);
} else if (score.behavioralScore > score.firmographicScore) {
  await enrollInEngagementNurture(lead);
} else {
  await enrollInEducationNurture(lead);
}
```

### 4. Sales Insights
Provide sales reps with lead insights:

```typescript
const score = engine.score(lead);

const insights = {
  score: score.totalScore,
  grade: score.grade,
  strongPoints: Object.entries(score.breakdown.firmographic)
    .filter(([_, v]) => v.score > 80)
    .map(([k, _]) => k),
  weakPoints: Object.entries(score.breakdown.behavioral)
    .filter(([_, v]) => v.score < 50)
    .map(([k, _]) => k),
};

await sendToSalesCRM(insights);
```

## Examples

Check out the [`examples/`](./examples) directory for more usage patterns:

- [`basic-usage.ts`](./examples/basic-usage.ts) - Complete usage examples with all configs

To run the examples:

```bash
npm install
npm run build
npx ts-node examples/basic-usage.ts
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run examples
npx ts-node examples/basic-usage.ts
```

## TypeScript Support

Fully typed for a great developer experience:

```typescript
import {
  LeadScoringEngine,
  Lead,
  LeadScore,
  ScoringConfig,
  FirmographicData,
  BehavioralData,
} from 'lead-scoring-engine';
```

## License

MIT

---

Built with ❤️ by Forge
