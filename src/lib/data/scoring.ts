type ScoreInput = {
  authorityScore: number;
  trafficScore: number;
  topicalFitScore: number;
  contactabilityScore: number;
  difficultyScore: number;
};

const weights = {
  authorityScore: 0.24,
  trafficScore: 0.18,
  topicalFitScore: 0.28,
  contactabilityScore: 0.2,
  difficultyScore: 0.1,
} as const;

export function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function scoreProspect(input: ScoreInput) {
  const value =
    input.authorityScore * weights.authorityScore +
    input.trafficScore * weights.trafficScore +
    input.topicalFitScore * weights.topicalFitScore +
    input.contactabilityScore * weights.contactabilityScore +
    (100 - input.difficultyScore) * weights.difficultyScore;

  return clampScore(value);
}
