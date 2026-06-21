import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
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
        <h1>Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "30px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <StatCard title="Total Analyses" value="0" />

          <StatCard title="High Risk" value="0" />

          <StatCard title="Safe Messages" value="0" />
        </div>

        <div
          style={{
            marginTop: "50px",
            background: "#111827",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <h2>Recent Activity</h2>

          <p
            style={{
              marginTop: "20px",
              color: "#cccccc",
            }}
          >
            No analysis history yet.
          </p>
        </div>
      </div>
    </div>
  );
}