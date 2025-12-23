type Props = {
  guess: number;
  onGuessChange: (value: number) => void;
  onSubmitGuess: () => void;
};

export default function GuessDial({
  guess,
  onGuessChange,
  onSubmitGuess,
}: Props) {
  return (
    <div>
      <input
        type="range"
        min={0}
        max={100}
        value={guess}
        onChange={(e) => onGuessChange(Number(e.target.value))}
      />
      <p>Guess: {guess}</p>
      <button onClick={onSubmitGuess}>Lock In Guess</button>
    </div>
  );
}
