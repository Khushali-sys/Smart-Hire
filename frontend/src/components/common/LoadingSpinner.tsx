export default function LoadingSpinner() {
  return (
    <div className="spinner-wrap">
      <div className="stack" style={{ justifyItems: "center" }}>
        <div className="spinner" />
        <div className="muted">Loading...</div>
      </div>
    </div>
  );
}
