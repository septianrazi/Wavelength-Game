import React from "react";

type Props = {
  initialGuess?: number;
  onSubmitGuess: (guess: number) => void;
};

export default function GuessDial({ initialGuess = 50, onSubmitGuess }: Props) {
  const [localGuess, setLocalGuess] = React.useState(initialGuess);

  function handleSubmit() {
    onSubmitGuess(localGuess);
  }

  return (
    <div>
      <input
        type="range"
        min={0}
        max={100}
        value={localGuess}
        onChange={(e) => setLocalGuess(Number(e.target.value))}
        // disabled={disabled}
      />
      <p>Guess: {localGuess}</p>
      <button onClick={handleSubmit}>Lock In Guess</button>
    </div>
  );
}
