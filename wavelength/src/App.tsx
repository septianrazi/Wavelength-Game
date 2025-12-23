import { useEffect, useState } from "react";
import SpectrumDisplay from "./SpectrumDisplay";
import ClueInput from "./ClueInput";
import GuessDial from "./GuessDial";
import { evaluateScore, SCORE_ZONES, type ScoreDefinition } from "./scoring";
import ScoringScreen from "./ScoringScreen";
type Phase = "turn_setup" | "clue" | "guess" | "score" | "gameOver";
type ScoreResult = "bullseye" | "close" | "near" | "miss";

export type Player = {
  id: number;
  name: string;
  score: number;
};

type TurnState = {
  number: number;
  clueGiverIndex: number;
  guesserIndex: number;
};

export default function App() {
  const WINNING_SCORE = 3;

  const [phase, setPhase] = useState<Phase>("turn_setup");

  const [target, setTarget] = useState<number | null>(null);
  const [clue, setClue] = useState("");
  const [guess, setGuess] = useState(50);

  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: "Player 1", score: 0 },
    { id: 2, name: "Player 2", score: 0 },
  ]);

  const [turn, setTurn] = useState<TurnState>({
    number: 1,
    clueGiverIndex: 0,
    guesserIndex: 1,
  });

  const [roundScore, setRoundScore] = useState<ScoreDefinition | null>(null);

  const isClueGiverPhase = phase === "clue";
  const isGuessPhase = phase === "guess";
  const activeClueGiver = players[turn.clueGiverIndex];
  const activeGuesser = players[turn.guesserIndex];

  const scoringPlayerIndex = turn.clueGiverIndex;
  const [hasScoredRound, setHasScoredRound] = useState(false);

  // Effect caller called after each render when phase, hasscored, target etc changes
  // Calculates score, puts it on the correct player and finishes

  useEffect(() => {
    if (phase === "score" && !hasScoredRound && target !== null) {
      const scoreDef = evaluateScore(target, guess);

      setRoundScore(scoreDef);

      setPlayers((prevPlayers) => {
        const updatedPlayers = prevPlayers.map((player, index) =>
          index === turn.clueGiverIndex
            ? {
                ...player,
                score: player.score + scoreDef.points,
              }
            : player
        );

        // ✅ Determine winner from UPDATED scores
        const topScore = Math.max(...updatedPlayers.map((p) => p.score));
        const topPlayers = updatedPlayers.filter((p) => p.score === topScore);

        if (
          topScore >= WINNING_SCORE &&
          topPlayers.length === 1 &&
          turn.number % 2 === 0
        ) {
          setPhase("gameOver");
        }

        return updatedPlayers;
      });

      setHasScoredRound(true);
    }
  }, [phase, hasScoredRound, target, guess, turn.clueGiverIndex]);

  const winner = (() => {
    const topScore = Math.max(...players.map((p) => p.score));
    const topPlayers = players.filter((p) => p.score === topScore);

    return topScore >= WINNING_SCORE && topPlayers.length === 1
      ? topPlayers[0]
      : null;
  })();

  //sdfaaaaaaaaaaaaaaa
  //asdfffffffffff
  //adsfffffffffffff

  // useEffect(() => {
  //   if (phase === "score" && !hasScoredRound && target !== null) {
  //     const scoreDef = evaluateScore(target, guess);

  //     setRoundScore(scoreDef);

  //     setPlayers((prev) =>
  //       prev.map((player, index) =>
  //         index === turn.clueGiverIndex
  //           ? { ...player, score: player.score + scoreDef.points }
  //           : player
  //       )
  //     );

  //     setHasScoredRound(true);
  //   }
  // }, [phase, hasScoredRound, target, guess, turn.clueGiverIndex]);

  // const topScore = Math.max(...players.map((p) => p.score));
  // const topPlayers = players.filter((p) => p.score === topScore);
  // const winner =
  //   topScore >= WINNING_SCORE && topPlayers.length === 1
  //     ? topPlayers[0]
  //     : undefined;

  // useEffect(() => {
  //   console.log("winner " + winner);
  //   if (phase === "score" && turn.number % 2 === 0 && winner) {
  //     setPhase("gameOver");
  //   }
  // }, [phase, winner]);
  // --------------------
  // FUNCTIONS
  // --------------------

  // Returns random number target between 0 to 100.
  function getRandomTarget(): number {
    const randomTarget = Math.floor(Math.random() * 101);
    console.log(randomTarget);
    return randomTarget;
  }

  // Returns score result based on target and guess difference
  function getScoreResult(target: number, guess: number): ScoreResult {
    const distance = Math.abs(target - guess);

    if (distance <= 5) return "bullseye";
    if (distance <= 12) return "close";
    if (distance <= 25) return "near";
    return "miss";
  }

  // Returns points from given score type
  function getScorePoints(result: ScoreResult): number {
    switch (result) {
      case "bullseye":
        return 3;
      case "close":
        return 2;
      case "near":
        return 1;
      default:
        return 0;
    }
  }

  // Resets the Board for the next turn
  function resetBoard() {
    setClue("");
    setGuess(50);
    setTarget(null);
    setPhase("turn_setup");
    setHasScoredRound(false);
  }

  // Change to the next Turn
  function changeTurn() {
    setTurn((prev) => ({
      number: prev.number + 1,
      clueGiverIndex: (prev.clueGiverIndex + 1) % players.length,
      guesserIndex: prev.clueGiverIndex,
    }));
    resetBoard();
  }

  // Resets the Game
  function resetGame() {
    resetBoard();
    setTurn({
      number: 1,
      clueGiverIndex: 0,
      guesserIndex: 1,
    });
    setPlayers((prev) => prev.map((p) => ({ ...p, score: 0 })));
  }

  // -------
  //TEMPLATE
  // -------
  return (
    <div style={{ padding: 40 }}>
      <h1>Wavelength</h1>

      <h3> Turn: {turn.number} </h3>
      <SpectrumDisplay left="Hot" right="Cold" />
      <p>Current phase: {phase}</p>

      {/* SETUP PHASE */}
      {phase === "turn_setup" && (
        <button
          onClick={() => {
            setTarget(getRandomTarget());
            setPhase("clue");
          }}
        >
          Start Round
        </button>
      )}

      {/* CLUE PHASE*/}
      {phase === "clue" && (
        <div>
          <p> For: {activeClueGiver.name}</p>
          <p>🎯 Target: {target}</p>

          <ClueInput
            clue={clue}
            onClueChange={setClue}
            onSubmit={() => setPhase("guess")}
            isClueGiverPhase={isClueGiverPhase}
          />
        </div>
      )}

      {/* GUESS PHASE*/}
      {phase === "guess" && (
        <div>
          <p> For: {activeGuesser.name}</p>
          <GuessDial
            guess={guess}
            onGuessChange={setGuess}
            onSubmitGuess={() => setPhase("score")}
          />
        </div>
      )}

      {/* SCORE PHASE */}
      {phase === "score" && target !== null && roundScore !== null && (
        <ScoringScreen
          clue={clue}
          target={target}
          guess={guess}
          score={roundScore}
          players={players}
          scoredPlayerIndex={scoringPlayerIndex}
          onNextRound={changeTurn}
          winner={winner}
        />
      )}

      {/* GAME OVER PHASE */}
      {phase === "gameOver" && winner && (
        <div>
          <h2>🏆 Game Over</h2>
          <h3>{winner.name} wins!</h3>

          <h4>Final Scores</h4>
          <ul>
            {players.map((player) => (
              <li key={player.id}>
                {player.name}: {player.score}
              </li>
            ))}
          </ul>

          <button onClick={resetGame}>Play Again</button>
        </div>
      )}
      {/* END */}
    </div>
  );
}
