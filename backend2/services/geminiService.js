const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function analyzeWithGemini(message) {

  const prompt = `You are an assistant that analyzes scam content. Return ONLY valid JSON (no extra text) that matches the following schema:\n\n{\n  "status": "SPAM" | "TRUE" | "UNCERTAIN",\n  "confidence": "0-100%",\n  "explanation": "A short 1-2 sentence summary of why this label was chosen.",\n  "reasoning": ["detailed reason 1", "detailed reason 2"],\n  "sources": [{ "title": "", "link": "" }] (optional)\n}\n\nMake the "reasoning" an array of 2-5 concise points explaining the decision.\n\nMessage:\n"""${message}"""\n\nRespond only with the JSON object and nothing else.`;

  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not set');
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt
    });

    console.log("Raw Gemini response:", JSON.stringify(response));

    let text = "";

    // Handle different response structures
    if (response.candidates && response.candidates[0]) {
      const candidate = response.candidates[0];
      if (candidate.content && candidate.content.parts) {
        text = candidate.content.parts.map(part => part.text).join("");
      } else if (candidate.output) {
        if (typeof candidate.output === 'string') text = candidate.output;
        else if (candidate.output[0] && candidate.output[0].content) text = candidate.output[0].content;
      }
    } else if (response.output && Array.isArray(response.output) && response.output[0]) {
      const out = response.output[0];
      if (out.content && Array.isArray(out.content)) {
        text = out.content.map(c => c.text || c).join("");
      } else if (typeof out === 'string') {
        text = out;
      }
    } else if (response.text) {
      text = response.text;
    }

    console.log("Extracted text:", text);

    // Clean fencing and whitespace
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    // Try to extract JSON object
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return jsonMatch[0];
    }

    // If no JSON found, return full text so controller can fallback
    return text;
  } catch (error) {
    console.log("Gemini error:", (error && error.message) || error);
    throw error;
  }
}

module.exports = analyzeWithGemini;
