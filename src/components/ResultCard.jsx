export default function ResultCard({ result }) {
  if (!result) return null;

  const statusRaw = result.status ?? result.risk;
  const status = typeof statusRaw === "string" ? statusRaw.toUpperCase() : "";

  const isTrue = status === "TRUE";
  const isSpam = status === "SPAM";
  const isUncertain = status === "UNCERTAIN";

  const badge = (() => {
    if (isTrue) return { bg: "rgba(16,185,129,0.15)", border: "#10b981", text: "#34d399" };
    if (isSpam) return { bg: "rgba(239,68,68,0.15)", border: "#ef4444", text: "#f87171" };
    if (isUncertain) return { bg: "rgba(234,179,8,0.15)", border: "#eab308", text: "#facc15" };
    return { bg: "rgba(148,163,184,0.12)", border: "#94a3b8", text: "#cbd5e1" };
  })();

  const sources = result.sources ?? result.source;
  const sourcesList = Array.isArray(sources)
    ? sources
    : typeof sources === "string" && sources.trim()
      ? [sources]
      : [];

  return (
    <div
      style={{
        background: "#111827",
        padding: "30px",
        borderRadius: "20px",
        marginTop: "30px",
        border: `1px solid ${badge.border}`
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 style={{ color: "#00e5ff", margin: 0 }}>Analysis Result</h2>

        <div
          style={{
            background: badge.bg,
            border: `1px solid ${badge.border}`,
            color: badge.text,
            padding: "8px 14px",
            borderRadius: "999px",
            fontWeight: 800,
            letterSpacing: "0.2px"
          }}
        >
          ✅ Status: {status || "N/A"}
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3 style={{ margin: 0, marginTop: "20px" }}>
          ✅ Confidence: {result.confidence ?? "N/A"}
        </h3>

        <p
          style={{
            marginTop: "15px",
            color: "#cccccc",
            lineHeight: 1.5
          }}
        >
          ✅ Explanation: {result.explanation ?? "N/A"}
        </p>
      </div>

      {Array.isArray(result.reasoning) && result.reasoning.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ margin: 0, marginBottom: "10px" }}>🔍 Reasoning</h3>
          <ul style={{ margin: 0, paddingLeft: "18px", color: "#e5e7eb" }}>
            {result.reasoning.map((r, idx) => (
              <li key={idx} style={{ marginTop: idx === 0 ? 0 : 6 }}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {sourcesList.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ margin: 0, marginBottom: "10px" }}>✅ Sources</h3>
          <ul style={{ margin: 0, paddingLeft: "18px", color: "#e5e7eb" }}>
            {sourcesList.map((s, idx) => (
              <li key={idx} style={{ marginTop: idx === 0 ? 0 : 6 }}>
                {typeof s === "string" ? s : JSON.stringify(s)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

