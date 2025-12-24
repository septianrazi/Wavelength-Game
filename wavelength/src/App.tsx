import { useEffect, useState } from "react";
import SpectrumDisplay from "./SpectrumDisplay";
import ClueInput from "./ClueInput";
import GuessDial from "./GuessDial";
import { evaluateScore, SCORE_ZONES, type ScoreDefinition } from "./scoring";
import ScoringScreen from "./ScoringScreen";
type GamePhase = "game_setup" | "playing" | "gameOver";
type RoundPhase = "turn_setup" | "clue" | "guess" | "score";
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

type GameState = {
  phase: GamePhase;
  players: Player[];
  winner: Player | null;
  turnState: TurnState;
};

type RoundState = {
  roundPhase: RoundPhase;
  clue: string;
  guess: number;
  target: number | null;
  hasScoredRound: boolean;
  roundScore: ScoreDefinition | null;
};

export default function App() {
  const WINNING_SCORE = 3;

  const initialGameState: GameState = {
    phase: "game_setup",
    players: [
      { id: 1, name: "Player 1", score: 0 },
      { id: 2, name: "Player 2", score: 0 },
    ],

    winner: null,
    turnState: {
      number: 1,
      clueGiverIndex: 0,
      guesserIndex: 1,
    },
  };

  const initialRoundState: RoundState = {
    roundPhase: "turn_setup",
    clue: "",
    guess: 50,
    target: null,
    roundScore: null,
    hasScoredRound: false,
  };

  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [roundState, setRoundState] = useState<RoundState>(initialRoundState);

  // const [roundScore, setRoundScore] = useState<ScoreDefinition | null>(null);

  const isClueGiverPhase = roundState.roundPhase === "clue";
  const isGuessPhase = roundState.roundPhase === "guess";
  const activeClueGiver = gameState.players[gameState.turnState.clueGiverIndex];
  const activeGuesser = gameState.players[gameState.turnState.guesserIndex];

  const scoringPlayerIndex = gameState.turnState.clueGiverIndex;
  // const [hasScoredRound, setHasScoredRound] = useState(false);

  // Effect caller called after each render when phase, hasscored, target etc changes
  // Calculates score, puts it on the correct player and finishes
  function scoreRound(target: number, guess: number) {
    if (
      // gameState.phase === "score" &&
      !roundState.hasScoredRound &&
      target !== null &&
      guess !== null
    ) {
      console.log("calculating score");
      let scoreDef = evaluateScore(target, guess);

      setGameState((prev) => {
        const updatedPlayers = prev.players.map((player, index) =>
          index === prev.turnState.clueGiverIndex
            ? {
                ...player,
                score: player.score + scoreDef.points,
              }
            : player
        );

        // ✅ Determine winner from UPDATED scores
        const topScore = Math.max(...updatedPlayers.map((p) => p.score));
        const topPlayers = updatedPlayers.filter((p) => p.score === topScore);

        const hasWinner =
          topScore >= WINNING_SCORE &&
          topPlayers.length === 1 &&
          prev.turnState.number % 2 === 0;

        return {
          ...prev,
          players: updatedPlayers,
          winner: hasWinner ? topPlayers[0] : null,
        };
      });

      setRoundState((prev) => ({
        ...prev,
        roundScore: scoreDef,
        roundPhase: "score",
      }));
    }
  }

  const winner = (() => {
    const topScore = Math.max(...gameState.players.map((p) => p.score));
    const topPlayers = gameState.players.filter((p) => p.score === topScore);

    return topScore >= WINNING_SCORE && topPlayers.length === 1
      ? topPlayers[0]
      : null;
  })();

  // --------------------
  // FUNCTIONS
  // --------------------

  // Returns random number target between 0 to 100.
  function getRandomTarget(): number {
    const randomTarget = Math.floor(Math.random() * 101);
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
    setRoundState({
      roundPhase: "turn_setup",
      clue: "",
      guess: 50,
      target: null,
      roundScore: null,
      hasScoredRound: false,
    });
  }

  // Change to the next Turn
  function changeTurn() {
    setGameState((prev) => ({
      ...prev,
      turnState: {
        number: prev.turnState.number + 1,
        clueGiverIndex:
          (prev.turnState.clueGiverIndex + 1) % prev.players.length,
        guesserIndex: prev.turnState.clueGiverIndex,
      },
    }));
    resetBoard();
  }

  // Resets the Game
  function resetGame() {
    resetBoard();
    setGameState({
      phase: "game_setup",
      players: [
        { id: 1, name: "Player 1", score: 0 },
        { id: 2, name: "Player 2", score: 0 },
      ],

      winner: null,
      turnState: {
        number: 1,
        clueGiverIndex: 0,
        guesserIndex: 1,
      },
    });
  }

  // Sets the Target for the Setup Phase and moves to the Clue Phase
  function setTarget() {
    const randNum = getRandomTarget();
    setRoundState((prev) => ({
      ...prev,
      target: randNum,
      roundPhase: "clue",
    }));
  }

  //Sets the clue for the clue phase and moves to the Guess Phase
  function setClue(clueInput: string) {
    setRoundState((prev) => ({
      ...prev,
      clue: clueInput,
      roundPhase: "guess",
    }));
  }

  // Determines the Guess for the guess phase and moves onto the scoring phase
  function setGuess(guessInput: number) {
    if (roundState.target !== null) {
      scoreRound(roundState.target, guessInput);
      console.log(roundState.roundScore);
    }

    setRoundState((prev) => ({
      ...prev,
      guess: guessInput,
      roundPhase: "score",
    }));
  }

  function checkWinnerOrChangeTurn() {
    if (gameState.winner !== null) {
      setGameState((prev) => ({
        ...prev,
        phase: "gameOver",
      }));
    } else {
      changeTurn();
    }
  }

  // -------
  //TEMPLATE
  // -------
  return (
    <div style={{ padding: 40 }}>
      <h1>Wavelength</h1>

      <h3> Turn: {gameState.turnState.number} </h3>
      <SpectrumDisplay left="Hot" right="Cold" />

      {/* ROUND SETUP PHASE */}
      {gameState.phase === "game_setup" && (
        <div>
          <h4>Game Setup </h4>
          <button
            onClick={() => {
              setGameState((prev) => ({
                ...prev,
                phase: "playing",
              }));
            }}
          >
            Start Game
          </button>
        </div>
      )}

      {gameState.phase === "playing" && (
        <p>Current Round phase: {roundState.roundPhase}</p>
      )}
      {/* ROUND SETUP PHASE */}
      {roundState.roundPhase === "turn_setup" &&
        gameState.phase === "playing" && (
          <button
            onClick={() => {
              setTarget();
            }}
          >
            Start Round
          </button>
        )}

      {/* CLUE PHASE*/}
      {roundState.roundPhase === "clue" && gameState.phase === "playing" && (
        <div>
          <p> For: {activeClueGiver.name}</p>
          <p>🎯 Target: {roundState.target}</p>

          <ClueInput onSubmit={setClue} isClueGiverPhase={isClueGiverPhase} />
        </div>
      )}

      {/* GUESS PHASE*/}
      {roundState.roundPhase === "guess" && gameState.phase === "playing" && (
        <div>
          <p> For: {activeGuesser.name}</p>
          <GuessDial onSubmitGuess={setGuess} />
        </div>
      )}

      {/* SCORE PHASE */}
      {roundState.roundPhase === "score" &&
        gameState.phase === "playing" &&
        roundState.target !== null &&
        roundState.roundScore !== null && (
          <ScoringScreen
            clue={roundState.clue}
            target={roundState.target}
            guess={roundState.guess}
            score={roundState.roundScore}
            players={gameState.players}
            scoredPlayerIndex={scoringPlayerIndex}
            onNextRound={checkWinnerOrChangeTurn}
          />
        )}

      {/* GAME OVER PHASE */}
      {gameState.phase === "gameOver" && winner && (
        <div>
          <h2>🏆 Game Over</h2>
          <h3>{winner.name} wins!</h3>

          <h4>Final Scores</h4>
          <ul>
            {gameState.players.map((player) => (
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
