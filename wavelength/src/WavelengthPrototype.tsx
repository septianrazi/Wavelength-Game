import { useState } from "react";

const SPECTRA = [
  { left: "Hot", right: "Cold" },
  { left: "Overrated", right: "Underrated" },
  { left: "Legal", right: "Illegal" },
  { left: "Introvert", right: "Extrovert" },
];

type Phase = "setup" | "clue" | "discussion" | "guess" | "reveal";

export default function WavelengthPrototype() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [spectrum, setSpectrum] = useState(SPECTRA[0]);
  const [target, setTarget] = useState(50);
  const [clue, setClue] = useState("");
  const [guess, setGuess] = useState<number | null>(null);

  function startRound() {
    const randomSpectrum = SPECTRA[Math.floor(Math.random() * SPECTRA.length)];

    setSpectrum(randomSpectrum);
    setTarget(Math.floor(Math.random() * 101));
    setClue("");
    setGuess(null);
    setPhase("clue");
  }

  return (
    <div
      style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1>Wavelength (Prototype)</h1>

      <h2>
        {spectrum.left} ←→ {spectrum.right}
      </h2>

      {phase === "setup" && <button onClick={startRound}>Start Round</button>}

      {phase === "clue" && (
        <>
          <p>
            <strong>Clue Giver Only:</strong>
          </p>
          <p>🎯 Target position: {target}</p>

          <input
            placeholder="Enter clue"
            value={clue}
            onChange={(e) => setClue(e.target.value)}
          />

          <br />
          <br />
          <button disabled={!clue} onClick={() => setPhase("discussion")}>
            Hide Target & Start Discussion
          </button>
        </>
      )}

      {phase === "discussion" && (
        <>
          <p>
            <strong>Clue:</strong> {clue}
          </p>
          <p>Discuss, then pass to guesser.</p>
          <button onClick={() => setPhase("guess")}>Go to Guess</button>
        </>
      )}

      {phase === "guess" && (
        <>
          <p>
            <strong>Clue:</strong> {clue}
          </p>

          <input
            type="range"
            min={0}
            max={100}
            value={guess ?? 50}
            onChange={(e) => setGuess(Number(e.target.value))}
          />
          <p>Guess: {guess ?? 50}</p>

          <button onClick={() => setPhase("reveal")}>Reveal</button>
        </>
      )}

      {phase === "reveal" && (
        <>
          <p>
            <strong>Clue:</strong> {clue}
          </p>
          <p>🎯 Target: {target}</p>
          <p>📍 Guess: {guess}</p>

          <p>Distance: {guess !== null ? Math.abs(guess - target) : "-"}</p>

          <button onClick={startRound}>Next Round</button>
        </>
      )}
    </div>
  );
}
