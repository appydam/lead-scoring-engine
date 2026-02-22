/**
 * Behavioral Scoring Module
 * Scores leads based on engagement and activity
 */

import { BehavioralData, ScoringConfig } from './types';

export class BehavioralScorer {
  private config: ScoringConfig['behavioral'];
  private recencyConfig?: ScoringConfig['recencyDecay'];

  constructor(
    config: ScoringConfig['behavioral'],
    recencyConfig?: ScoringConfig['recencyDecay']
  ) {
    this.config = config;
    this.recencyConfig = recencyConfig;
  }

  score(data: BehavioralData): {
    score: number;
    breakdown: { [key: string]: { score: number; weight: number; contribution: number } };
  } {
    if (!this.config.enabled) {
      return { score: 0, breakdown: {} };
    }

    const breakdown: {
      [key: string]: { score: number; weight: number; contribution: number };
    } = {};
    let totalWeightedScore = 0;
    let totalWeight = 0;

    // Email engagement scoring
    if (this.config.rules.emailEngagement && data.emailEngagement) {
      const { weight, minOpens = 0, minClicks = 0 } = this.config.rules.emailEngagement;
      const { opensCount, clicksCount, lastEngaged } = data.emailEngagement;

      let score = 0;
      score += Math.min(100, (opensCount / Math.max(1, minOpens)) * 50);
      score += Math.min(50, (clicksCount / Math.max(1, minClicks)) * 50);

      // Apply recency decay if configured and last engaged date is available
      if (this.recencyConfig?.enabled && lastEngaged) {
        score = this.applyRecencyDecay(score, lastEngaged);
      }

      const contribution = (score * weight) / 100;
      breakdown.emailEngagement = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Website activity scoring
    if (this.config.rules.websiteActivity && data.websiteActivity) {
      const {
        weight,
        minPageViews = 1,
        pricingPageWeight = 20,
        demoRequestWeight = 30,
      } = this.config.rules.websiteActivity;

      const {
        pageViews,
        sessionCount,
        avgSessionDuration,
        pricingPageVisits,
        demoRequests,
        lastVisit,
      } = data.websiteActivity;

      let score = 0;

      // Page views (30% of website activity score)
      score += Math.min(30, (pageViews / minPageViews) * 30);

      // Session engagement (20% - based on session count and duration)
      const sessionScore =
        Math.min(10, sessionCount * 2) + Math.min(10, avgSessionDuration / 60);
      score += sessionScore;

      // Pricing page visits (weighted)
      score += Math.min(pricingPageWeight, pricingPageVisits * 10);

      // Demo requests (weighted)
      score += Math.min(demoRequestWeight, demoRequests * 15);

      // Apply recency decay if configured
      if (this.recencyConfig?.enabled && lastVisit) {
        score = this.applyRecencyDecay(score, lastVisit);
      }

      const contribution = (score * weight) / 100;
      breakdown.websiteActivity = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Product usage scoring
    if (this.config.rules.productUsage && data.productUsage) {
      const {
        weight,
        trialStartedWeight = 30,
        usageFrequencyWeight = 70,
      } = this.config.rules.productUsage;

      const { trialStarted, featuresUsed, activeUsers, usageFrequency } =
        data.productUsage;

      let score = 0;

      // Trial started
      if (trialStarted) {
        score += trialStartedWeight;

        // Apply recency decay based on trial start date
        if (this.recencyConfig?.enabled) {
          score = this.applyRecencyDecay(score, trialStarted);
        }
      }

      // Usage frequency
      const frequencyScores = {
        daily: 100,
        weekly: 70,
        monthly: 40,
        rarely: 10,
      };
      score += (frequencyScores[usageFrequency] * usageFrequencyWeight) / 100;

      // Features used bonus (up to 20 points)
      score += Math.min(20, featuresUsed.length * 4);

      // Active users bonus (up to 10 points)
      score += Math.min(10, activeUsers * 2);

      const contribution = (score * weight) / 100;
      breakdown.productUsage = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Content engagement scoring
    if (this.config.rules.contentEngagement && data.contentEngagement) {
      const {
        weight,
        whitepaperWeight = 15,
        webinarWeight = 20,
      } = this.config.rules.contentEngagement;

      const { blogPostsRead, whitepaperDownloads, webinarsAttended } =
        data.contentEngagement;

      let score = 0;

      // Blog posts (up to 30 points)
      score += Math.min(30, blogPostsRead * 5);

      // Whitepapers (weighted)
      score += Math.min(whitepaperWeight, whitepaperDownloads * 15);

      // Webinars (weighted)
      score += Math.min(webinarWeight, webinarsAttended * 20);

      const contribution = (score * weight) / 100;
      breakdown.contentEngagement = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Normalize to 0-100 scale
    const finalScore = totalWeight > 0 ? (totalWeightedScore / totalWeight) * 100 : 0;

    return {
      score: Math.round(finalScore * 100) / 100,
      breakdown,
    };
  }

  /**
   * Apply exponential decay based on recency
   * Score decays by 50% every halfLifeDays
   */
  private applyRecencyDecay(score: number, date: Date): number {
    if (!this.recencyConfig?.enabled || !this.recencyConfig.halfLifeDays) {
      return score;
    }

    const daysSince = (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24);
    const halfLives = daysSince / this.recencyConfig.halfLifeDays;
    const decayFactor = Math.pow(0.5, halfLives);

    return score * decayFactor;
  }
}
