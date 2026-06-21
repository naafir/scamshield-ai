import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ResultCard from "../components/ResultCard";
import API from "../services/api";

export default function Analyzer() {

  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeMessage = async () => {

    if (!message.trim()) {
      alert("Please enter a message to analyze.");
      return;
    }

    try {

      setLoading(true);

      const response = await API.post("/api/analyze", {
        message
      });

      setResult(response.data);

    } catch (error) {

      console.log(error);

      setResult({
        status: "ERROR",
        confidence: "0%",
        explanation: "Failed to analyze message. Please try again."
      });

    } finally {

      setLoading(false);

    }

  };

  return (

    <div
      style={{
        display: "flex",
        background: "#0b1020",
        color: "white",
        minHeight: "100vh"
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

        <h1>Scam Analyzer</h1>

        <textarea
          rows="10"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste suspicious message..."
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "20px",
            borderRadius: "15px",
            fontSize: "16px",
            resize: "none"
          }}
        />

        <button
          onClick={analyzeMessage}
          disabled={loading}
          style={{
            marginTop: "20px",
            padding: "15px 40px",
            background: loading ? "#6b7280" : "#00e5ff",
            border: "none",
            borderRadius: "10px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "18px",
            fontWeight: "bold"
          }}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        <ResultCard result={result} />

      </div>

    </div>

  );

}