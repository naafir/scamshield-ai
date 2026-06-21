import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <>
      <Navbar />

      <div
        className="home-container"
        style={{
          minHeight: "100vh",
          background: "#0b1020",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "100px",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            color: "#00e5ff",
            marginBottom: "20px",
          }}
        >
          ScamShield AI
        </h1>

        <h2>Detect scams using Artificial Intelligence</h2>

        <p
          style={{
            marginTop: "20px",
            maxWidth: "700px",
            textAlign: "center",
            color: "#cccccc",
          }}
        >
          Analyze suspicious messages, emails, URLs and screenshots using AI and
          protect yourself from online scams.
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "15px 35px",
            background: "#00e5ff",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>

        <div
          style={{
            display: "flex",
            gap: "30px",
            marginTop: "70px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <FeatureCard
            title="AI Analysis"
            description="Detect scam messages with Gemini AI."
          />

          <FeatureCard
            title="History"
            description="Save previous analyses and review them anytime."
          />

          <FeatureCard
            title="Security"
            description="Protect yourself from phishing and fraud."
          />
        </div>
      </div>
    </>
  );
}