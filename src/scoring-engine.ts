/**
 * Lead Scoring Engine
 * Combines firmographic and behavioral scoring
 */

import { Lead, LeadScore, ScoringConfig } from './types';
import { FirmographicScorer } from './firmographic-scorer';
import { BehavioralScorer } from './behavioral-scorer';

export class LeadScoringEngine {
  private config: ScoringConfig;
  private firmographicScorer: FirmographicScorer;
  private behavioralScorer: BehavioralScorer;

  constructor(config: ScoringConfig) {
    this.config = config;
    this.firmographicScorer = new FirmographicScorer(config.firmographic);
    this.behavioralScorer = new BehavioralScorer(
      config.behavioral,
      config.recencyDecay
    );
  }

  /**
   * Score a single lead
   */
  score(lead: Lead): LeadScore {
    // Score firmographic data
    const firmographicResult = this.firmographicScorer.score(lead.firmographic);

    // Score behavioral data
    const behavioralResult = this.behavioralScorer.score(lead.behavioral);

    // Combine scores with configured weights
    const firmographicWeight = this.config.firmographic.enabled
      ? this.config.firmographic.weight
      : 0;
    const behavioralWeight = this.config.behavioral.enabled
      ? this.config.behavioral.weight
      : 0;

    const totalWeight = firmographicWeight + behavioralWeight;

    const totalScore =
      totalWeight > 0
        ? (firmographicResult.score * firmographicWeight +
            behavioralResult.score * behavioralWeight) /
          totalWeight
        : 0;

    // Assign grade
    const grade = this.scoreToGrade(totalScore);

    return {
      leadId: lead.id,
      companyName: lead.firmographic.companyName,
      totalScore: Math.round(totalScore * 100) / 100,
      firmographicScore: firmographicResult.score,
      behavioralScore: behavioralResult.score,
      grade,
      breakdown: {
        firmographic: firmographicResult.breakdown,
        behavioral: behavioralResult.breakdown,
      },
      scoredAt: new Date(),
    };
  }

  /**
   * Score multiple leads in batch
   */
  scoreBatch(leads: Lead[]): LeadScore[] {
    return leads.map((lead) => this.score(lead));
  }

  /**
   * Score a lead and return only if it meets the minimum threshold
   */
  scoreWithThreshold(lead: Lead, minScore: number): LeadScore | null {
    const score = this.score(lead);
    return score.totalScore >= minScore ? score : null;
  }

  /**
   * Convert numeric score to letter grade
   */
  private scoreToGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
    if (score >= 90) return 'A';
    if (score >= 75) return 'B';
    if (score >= 60) return 'C';
    if (score >= 45) return 'D';
    return 'F';
  }

  /**
   * Get scoring configuration
   */
  getConfig(): ScoringConfig {
    return { ...this.config };
  }

  /**
   * Update scoring configuration
   */
  updateConfig(config: Partial<ScoringConfig>): void {
    this.config = { ...this.config, ...config };
    this.firmographicScorer = new FirmographicScorer(this.config.firmographic);
    this.behavioralScorer = new BehavioralScorer(
      this.config.behavioral,
      this.config.recencyDecay
    );
  }
}
