const analyzeWithGemini = require("../services/geminiService");
const analyzeWithLocalAI = require("../services/localAiService");
const factCheck = require("../services/factCheckService");
const detectMessage = require("../services/detectService");

exports.analyzeMessage = async (req, res) => {

  try {

    const { message } = req.body;
    
    console.log("Received message:", message);

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        status: "ERROR",
        explanation: "Please provide a message to analyze"
      });
    }

    let result = null;

    // Prefer the free Xenova-based AI model
    try {
      const aiResponse = await analyzeWithLocalAI(message);
      console.log("Local AI Response:", aiResponse);

      try {
        const cleanResponse = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
        const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);

        if (jsonMatch) {
          result = JSON.parse(jsonMatch[0]);
        } else {
          result = JSON.parse(cleanResponse);
        }
      } catch (parseError) {
        console.log("Local parse error:", parseError);
        console.log("Raw response:", aiResponse);
        result = null;
      }
    } catch (localError) {
      console.log("Local AI failed:", localError && localError.message ? localError.message : localError);
      result = null;
    }

    // If local Xenova AI fails, optionally try Gemini when configured
    if (!result && process.env.USE_GEMINI === "true" && process.env.GEMINI_API_KEY) {
      try {
        const aiResponse = await analyzeWithGemini(message);
        console.log("Gemini AI Response:", aiResponse);

        try {
          const cleanResponse = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
          const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);

          if (jsonMatch) {
            result = JSON.parse(jsonMatch[0]);
          } else {
            result = JSON.parse(cleanResponse);
          }
        } catch (parseError) {
          console.log("Gemini parse error:", parseError);
          console.log("Raw response:", aiResponse);
          result = null;
        }
      } catch (aiError) {
        console.log("Gemini call failed:", aiError && aiError.message ? aiError.message : aiError);
        result = null;
      }
    }

    // Fallback to local detector if AI did not return a usable result
    if (!result) {
      const detected = detectMessage(message);
      if (detected) {
        result = detected;
      } else {
        result = {
          status: "UNCERTAIN",
          confidence: "50%",
          explanation: "Could not determine automatically."
        };
      }
    }

    // Try to include fact-check sources (best-effort)
    try {
      const sources = await factCheck(message);
      if (sources && sources.length) {
        result.sources = sources;
      }
    } catch (fcErr) {
      console.log("Fact-check error:", fcErr && fcErr.message ? fcErr.message : fcErr);
    }

    console.log("Final result:", result);
    res.json(result);

  } catch (error) {

    console.log("Controller error:", error);

    res.status(500).json({
      status: "ERROR",
      explanation: "Internal Server Error: " + error.message
    });

  }

};
