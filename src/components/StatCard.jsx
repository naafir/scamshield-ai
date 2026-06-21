export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "#111827",
        width: "250px",
        padding: "30px",
        borderRadius: "20px",
      }}
    >
      <h3 style={{ color: "#00e5ff" }}>{title}</h3>

      <h1 style={{ marginTop: "20px" }}>{value}</h1>
    </div>
  );
}