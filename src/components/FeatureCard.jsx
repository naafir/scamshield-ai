export default function FeatureCard({ title, description }) {
  return (
    <div
      style={{
        background: "#111827",
        width: "300px",
        padding: "30px",
        borderRadius: "15px",
      }}
    >
      <h2 style={{ color: "#00e5ff" }}>{title}</h2>

      <p
        style={{
          marginTop: "15px",
          color: "#cccccc",
        }}
      >
        {description}
      </p>
    </div>
  );
}