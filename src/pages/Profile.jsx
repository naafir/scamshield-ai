import Sidebar from "../components/Sidebar";

export default function Profile() {
  return (
    <div
      style={{
        display: "flex",
        background: "#0b1020",
        minHeight: "100vh",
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
        <h1>Profile</h1>

        <div
          style={{
            background: "#111827",
            padding: "30px",
            borderRadius: "20px",
            width: "400px",
            marginTop: "30px",
          }}
        >
          <h2>Guest User</h2>

          <p style={{ marginTop: "20px", color: "#cccccc" }}>
            Email: guest@example.com
          </p>

          <p style={{ marginTop: "10px", color: "#cccccc" }}>
            Total Analyses: 0
          </p>
        </div>
      </div>
    </div>
  );
}