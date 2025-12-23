import { evaluateScore, type ScoreDefinition } from "./scoring";
import { type Player } from "./App";

type ScoringScreenProps = {
  clue: string;
  target: number;
  guess: number;
  score: ScoreDefinition;
  players: Player[];
  winner: Player | undefined | null;
  scoredPlayerIndex: number;
  onNextRound: () => void;
};

export default function ScoringScreen({
  clue,
  target,
  guess,
  score,
  players,
  scoredPlayerIndex,
  onNextRound,
  winner,
}: ScoringScreenProps) {
  const result = score;
  const resultZone = result.zone;
  const points = result.points;

  return (
    <div>
      <h2>Scoring</h2>

      <p>
        <strong>Clue:</strong> {clue}
      </p>
      <p>🎯 Target: {target}</p>
      <p>📍 Guess: {guess}</p>

      <p>
        Result: {resultZone === "bullseye" && "🎯 Bullseye!"}
        {resultZone === "close" && "🟡 Close!"}
        {resultZone === "near" && "🟢 Near"}
        {resultZone === "miss" && "❌ Miss"}
      </p>

      <p>Points earned: {points}</p>

      <h3>Total Scores</h3>
      <ul>
        {players.map((player, index) => (
          <li key={player.id}>
            {player.name}: {player.score}
            {index === scoredPlayerIndex && " ⭐"}
          </li>
        ))}
      </ul>

      {<button onClick={onNextRound}>Next Round</button>}
    </div>
  );
}
