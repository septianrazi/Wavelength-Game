type Props = {
  left: string;
  right: string;
};

export default function SpectrumDisplay({ left, right }: Props) {
  return (
    <div style={{ marginBottom: 20 }}>
      <strong>{left}</strong>
      <span style={{ margin: "0 10px" }}>←→</span>
      <strong>{right}</strong>
    </div>
  );
}
