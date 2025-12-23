type Props = {
  clue: string;
  onClueChange: (newValue: string) => void;
  onSubmit: () => void;
  isClueGiverPhase: boolean;
};

export default function ClueInput({
  clue,
  onClueChange,
  onSubmit,
  isClueGiverPhase,
}: Props) {
  return (
    <div>
      <input
        value={clue}
        onChange={(e) => onClueChange(e.target.value)}
        disabled={!isClueGiverPhase}
      />
      <button onClick={onSubmit}>Submit Clue</button>
    </div>
  );
}
