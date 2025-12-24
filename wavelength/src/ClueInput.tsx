import React from "react";

type Props = {
  onSubmit: (clue: string) => void;
  isClueGiverPhase: boolean;
};

export default function ClueInput({ onSubmit, isClueGiverPhase }: Props) {
  const [typedClue, setTypedClue] = React.useState("");

  function handleSubmit() {
    // if (!typedClue.trim()) return;
    onSubmit(typedClue);
    setTypedClue(""); // reset for next round
  }

  return (
    <div>
      <input value={typedClue} onChange={(e) => setTypedClue(e.target.value)} />
      <button onClick={handleSubmit}>Submit Clue</button>
    </div>
  );
}
