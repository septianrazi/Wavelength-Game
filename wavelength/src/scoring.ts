export type ScoreZone = "bullseye" | "close" | "near" | "miss";

export type ScoreDefinition = {
  zone: ScoreZone;
  maxDistance: number;
  points: number;
};

export const SCORE_ZONES: ScoreDefinition[] = [
  { zone: "bullseye", maxDistance: 5, points: 3 },
  { zone: "close", maxDistance: 12, points: 2 },
  { zone: "near", maxDistance: 25, points: 1 },
  { zone: "miss", maxDistance: Infinity, points: 0 },
];

export function evaluateScore(
  target: number,
  guess: number
): ScoreDefinition {
  const distance = Math.abs(target - guess);

  return (
    SCORE_ZONES.find(zone => distance <= zone.maxDistance)!
  );
}
