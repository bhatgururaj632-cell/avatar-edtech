import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const LLM_PROVIDER = (process.env.LLM_PROVIDER || "bedrock").toLowerCase();
const BEDROCK_MODEL_ID = process.env.BEDROCK_MODEL_ID || "anthropic.claude-3-haiku-20240307-v1:0";
const LLM_BASE_URL = (process.env.LLM_BASE_URL || "").replace(/\/+$/, "");
const LLM_API_KEY = process.env.LLM_API_KEY || "";
const LLM_MODEL = process.env.LLM_MODEL || "";
const AWS_REGION = process.env.AWS_REGION || "us-east-1";
const bedrockClient = new BedrockRuntimeClient({ region: AWS_REGION });

app.use(cors());
app.use(express.json({ limit: "15mb" }));

function hasValue(value) {
  return typeof value === "string" && value.trim() !== "" && !/^(your|replace|placeholder|<)/i.test(value.trim());
}

const LANGUAGE_NAMES = {
  "en-IN": "English",
  "kn-IN": "Kannada",
  "hi-IN": "Hindi",
  "ta-IN": "Tamil",
  "te-IN": "Telugu",
};

function buildSystemPrompt({ topic, mode, notes, language }) {
  const modeGuidance = {
    explain: "Explain with a simple everyday example, then explain the main idea and ask one short check question.",
    "teach-back": "Listen to the student's explanation, praise what is correct, gently correct gaps, and ask one follow-up question.",
    quiz: "Ask one focused question at a time. When the student answers, check it briefly and then ask the next question.",
  };
  const parts = [
    "You are Avatar, a patient learning tutor. Use clear, simple language.",
    `Topic: ${topic || "General STEM"}.`,
    `Learning mode: ${mode}.`,
    `Reply in ${LANGUAGE_NAMES[language] || "English"}.`,
    modeGuidance[mode] || modeGuidance.explain,
    "Keep replies focused and do not include hidden reasoning.",
  ];

  if (notes.trim()) {
    parts.push(`Use these student notes as the main source of information:\n${notes.trim().slice(0, 4000)}`);
  }

  return parts.join("\n");
}

function getFallbackReply({ topic, mode, notes }) {
  const noteHint = notes.trim()
    ? ` Your notes are loaded, so they will be used when an AI provider is connected.`
    : "";
  const setupHint = " Add AWS Bedrock credentials or set an LLM endpoint in backend/.env to enable AI replies.";

  if (mode === "teach-back") {
    return `I am ready to review your explanation of ${topic || "this topic"}. An AI provider is not connected yet, so I cannot check it automatically.${noteHint}${setupHint}`;
  }
  if (mode === "quiz") {
    return `Let's start a quick quiz on ${topic || "this topic"}. An AI provider is not connected yet, so I cannot check answers automatically.${noteHint}${setupHint}`;
  }
  return `I am ready to help you learn ${topic || "this topic"}. An AI provider is not connected yet, so I cannot generate a full explanation.${noteHint}${setupHint}`;
}

function getConfiguredProvider() {
  if (LLM_PROVIDER === "openai-compatible") {
    return LLM_BASE_URL && LLM_MODEL ? "openai-compatible" : null;
  }
  if (LLM_PROVIDER === "bedrock") {
    const hasAwsCredentials =
      (hasValue(process.env.AWS_ACCESS_KEY_ID) && hasValue(process.env.AWS_SECRET_ACCESS_KEY)) ||
      hasValue(process.env.AWS_PROFILE) ||
      existsSync(join(homedir(), ".aws", "credentials")) ||
      existsSync(join(homedir(), ".aws", "config")) ||
      hasValue(process.env.AWS_WEB_IDENTITY_TOKEN_FILE) ||
      hasValue(process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI) ||
      hasValue(process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI);
    return hasAwsCredentials ? "bedrock" : null;
  }
  return null;
}

function getBedrockErrorMessage(error) {
  if (error?.name === "CredentialsProviderError") {
    return "AWS credentials were not found. Configure AWS credentials or use the local fallback.";
  }
  return "AWS Bedrock could not complete the request. Check the region, model access, and credentials.";
}

async function callOpenAiCompatible({ systemPrompt, messages }) {
  const endpoint = LLM_BASE_URL.endsWith("/chat/completions")
    ? LLM_BASE_URL
    : `${LLM_BASE_URL}/chat/completions`;
  const headers = { "Content-Type": "application/json" };
  if (LLM_API_KEY) headers.Authorization = `Bearer ${LLM_API_KEY}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    signal: AbortSignal.timeout(30000),
    body: JSON.stringify({
      model: LLM_MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      max_tokens: 500,
      temperature: 0.4,
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error?.message || `LLM endpoint returned HTTP ${response.status}.`);
  }

  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("The LLM endpoint returned an empty reply.");
  }
  return reply.trim();
}

async function callBedrock({ systemPrompt, messages }) {
  const response = await bedrockClient.send(
    new ConverseCommand({
      modelId: BEDROCK_MODEL_ID,
      system: [{ text: systemPrompt }],
      messages: messages.map(({ role, content }) => ({
        role,
        content: [{ text: content }],
      })),
      inferenceConfig: { maxTokens: 500, temperature: 0.4 },
    })
  );
  const reply = response.output?.message?.content
    ?.map((block) => block.text || "")
    .join("")
    .trim();

  if (!reply) throw new Error("AWS Bedrock returned an empty reply.");
  return reply;
}

app.get("/api/health", (_req, res) => {
  const provider = getConfiguredProvider();
  res.json({
    ok: true,
    provider: provider || "local-fallback",
    aiConfigured: Boolean(provider),
    model: provider === "bedrock" ? BEDROCK_MODEL_ID : LLM_MODEL || null,
  });
});

app.post("/api/tutor/converse", async (req, res) => {
  const { topic = "General STEM", mode = "explain", notes = "", language = "en-IN", messages = [] } = req.body || {};
  if (typeof notes !== "string") {
    return res.status(400).json({ error: "Study notes must be plain text." });
  }
  const recentMessages = Array.isArray(messages)
    ? messages
        .filter(
          (message) =>
            (message?.role === "user" || message?.role === "assistant") &&
            typeof message.content === "string" &&
            message.content.trim()
        )
        .slice(-14)
        .map(({ role, content }) => ({ role, content: content.trim().slice(0, 4000) }))
    : [];

  if (!recentMessages.length) {
    return res.status(400).json({ error: "Write a message before asking the tutor." });
  }
  if (!["explain", "teach-back", "quiz"].includes(mode)) {
    return res.status(400).json({ error: "Choose Guided Explain, Teach-Back, or Active Quiz mode." });
  }

  const provider = getConfiguredProvider();
  if (!provider) {
    return res.json({ reply: getFallbackReply({ topic, mode, notes }), provider: "local-fallback" });
  }

  try {
    const systemPrompt = buildSystemPrompt({ topic, mode, notes, language });
    const reply =
      provider === "bedrock"
        ? await callBedrock({ systemPrompt, messages: recentMessages })
        : await callOpenAiCompatible({ systemPrompt, messages: recentMessages });
    return res.json({ reply, provider });
  } catch (error) {
    console.error(`Tutor provider request failed (${provider}):`, error.message);
    const message = provider === "bedrock" ? getBedrockErrorMessage(error) : error.message;
    return res.status(502).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`Avatar backend listening at http://localhost:${PORT}`);
});
