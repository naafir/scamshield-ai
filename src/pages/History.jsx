import Sidebar from "../components/Sidebar";

export default function History() {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0b1020",
        color: "white",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
          marginLeft: "250px",
          width: "calc(100% - 250px)",
          boxSizing: "border-box"
        }}
      >
        <h1>Analysis History</h1>

        <div
          style={{
            background: "#111827",
            padding: "25px",
            borderRadius: "20px",
            marginTop: "30px",
          }}
        >
          <h3>Risk: High</h3>

          <p style={{ marginTop: "15px", color: "#cccccc" }}>
            Congratulations! You won ₹50,000.
          </p>
        </div>

        <div
          style={{
            background: "#111827",
            padding: "25px",
            borderRadius: "20px",
            marginTop: "20px",
          }}
        >
          <h3>Risk: Safe</h3>

          <p style={{ marginTop: "15px", color: "#cccccc" }}>
            Meeting postponed to tomorrow.
          </p>
        </div>
      </div>
    </div>
  );
}