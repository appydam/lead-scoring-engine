/**
 * Firmographic Scoring Module
 * Scores leads based on company characteristics
 */

import { FirmographicData, ScoringConfig } from './types';

export class FirmographicScorer {
  private config: ScoringConfig['firmographic'];

  constructor(config: ScoringConfig['firmographic']) {
    this.config = config;
  }

  score(data: FirmographicData): {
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

    // Industry match scoring
    if (this.config.rules.industryMatch && data.industry) {
      const isMatch = this.config.rules.industryMatch.targetIndustries.some(
        (target) => target.toLowerCase() === data.industry?.toLowerCase()
      );
      const score = isMatch ? 100 : 0;
      const weight = this.config.rules.industryMatch.weight;
      const contribution = (score * weight) / 100;

      breakdown.industryMatch = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Employee count range scoring
    if (this.config.rules.employeeCountRange && data.employeeCount) {
      const { min, max, weight } = this.config.rules.employeeCountRange;
      let score = 0;

      if (data.employeeCount >= min && data.employeeCount <= max) {
        score = 100;
      } else if (data.employeeCount < min) {
        // Gradually decrease score for smaller companies
        score = Math.max(0, (data.employeeCount / min) * 100);
      } else {
        // Gradually decrease score for larger companies
        const excess = data.employeeCount - max;
        score = Math.max(0, 100 - (excess / max) * 50);
      }

      const contribution = (score * weight) / 100;
      breakdown.employeeCount = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Revenue range scoring
    if (this.config.rules.revenueRange && data.annualRevenue) {
      const { min, max, weight } = this.config.rules.revenueRange;
      let score = 0;

      if (data.annualRevenue >= min && data.annualRevenue <= max) {
        score = 100;
      } else if (data.annualRevenue < min) {
        score = Math.max(0, (data.annualRevenue / min) * 100);
      } else {
        const excess = data.annualRevenue - max;
        score = Math.max(0, 100 - (excess / max) * 50);
      }

      const contribution = (score * weight) / 100;
      breakdown.revenue = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Tech stack match scoring
    if (this.config.rules.techStackMatch && data.techStack) {
      const matchCount = data.techStack.filter((tech) =>
        this.config.rules.techStackMatch!.targetTech.some(
          (target) => target.toLowerCase() === tech.toLowerCase()
        )
      ).length;

      const score =
        this.config.rules.techStackMatch.targetTech.length > 0
          ? (matchCount / this.config.rules.techStackMatch.targetTech.length) * 100
          : 0;

      const weight = this.config.rules.techStackMatch.weight;
      const contribution = (score * weight) / 100;

      breakdown.techStack = { score, weight, contribution };
      totalWeightedScore += contribution;
      totalWeight += weight;
    }

    // Funding stage scoring
    if (this.config.rules.fundingStage && data.fundingStage) {
      const isMatch = this.config.rules.fundingStage.targetStages.includes(
        data.fundingStage
      );
      const score = isMatch ? 100 : 0;
      const weight = this.config.rules.fundingStage.weight;
      const contribution = (score * weight) / 100;

      breakdown.fundingStage = { score, weight, contribution };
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
}
