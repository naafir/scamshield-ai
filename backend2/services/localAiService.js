const { AutoTokenizer, AutoModelForCausalLM } = require('@xenova/transformers');

let model = null;
let tokenizer = null;

const DEFAULT_MODEL_ID = 'Xenova/gpt2';

async function loadLocalModel() {
  if (model && tokenizer) return;

  let modelId = DEFAULT_MODEL_ID;
  const localPath = process.env.LOCAL_MODEL_PATH;
  if (localPath) {
    const fs = require('fs');
    if (fs.existsSync(localPath)) {
      modelId = localPath;
    } else {
      console.log(`LOCAL_MODEL_PATH does not exist, falling back to ${DEFAULT_MODEL_ID}`);
    }
  }

  tokenizer = await AutoTokenizer.from_pretrained(modelId);
  model = await AutoModelForCausalLM.from_pretrained(modelId, {
    quantization: 'int8'
  });
}

async function analyzeWithLocalAI(message) {
  await loadLocalModel();

  const prompt = `You are a cybersecurity assistant that inspects messages for scam risk. Return only a single JSON object with the exact schema below and nothing else.\n\n{\n  "status": "SPAM" | "TRUE" | "UNCERTAIN",\n  "confidence": "0-100%",\n  "explanation": "A short 1-2 sentence reason for the label.",\n  "reasoning": ["point 1", "point 2", "point 3"]\n}\n\nRules:\n- Use SPAM when the message is clearly fraudulent, phishing, or suspicious.\n- Use TRUE when the message appears legitimate and safe.\n- Use UNCERTAIN when it is ambiguous or the message could be either.\n- Choose a whole percent confidence like \"85%\" or \"100%\".\n- Provide 2-4 concise reasoning points explaining the strongest clues.\n- If the message contains urgency, rewards, account verification, money requests, unexpected links, attachments, or threats, label SPAM.\n- If the message is a normal notification, service update, or friendly conversation, label TRUE.\n\nMessage:\n"""${message}"""\n\nRespond only with valid JSON. Do not add markdown, code fences, or extra text.`;

  const encoded = await tokenizer.encode(prompt);
  const output = await model.generate(encoded.ids, {
    max_new_tokens: 256,
    temperature: 0.1,
    top_p: 0.9,
    return_full_text: false,
    early_stopping: true
  });

  return output.generated_text;
}

module.exports = analyzeWithLocalAI;
