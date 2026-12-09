import { readFile } from "fs/promises";
import path from "path";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import {
  getPublicExperience,
  getPublicProfile,
  getPublicProjects,
  getPublicServices,
  getPublicSkillsGrouped,
} from "@/services/public-content-service";

type ChatAnswer = {
  answer: string;
  confidence: number;
  sources: string[];
  model: string;
  assistantMessageId?: string;
};

type KnowledgeChunk = {
  title: string;
  content: string;
};

type PortfolioContext = {
  structuredContext: string;
  knowledgeChunks: KnowledgeChunk[];
};

const KNOWLEDGE_FILE = path.join(process.cwd(), "data", "portfolio-knowledge.md");
const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "about",
  "what",
  "when",
  "where",
  "which",
  "does",
  "have",
  "has",
  "his",
  "her",
  "you",
  "your",
  "can",
  "who",
  "how",
  "tell",
  "me",
  "क्या",
  "और",
  "के",
  "की",
  "को",
  "में",
  "से",
  "है",
  "बारे",
  "मुझे",
  "बताइए",
]);

let knowledgeMarkdownCache: string | null = null;

async function loadKnowledgeMarkdown() {
  if (knowledgeMarkdownCache !== null) {
    return knowledgeMarkdownCache;
  }

  try {
    knowledgeMarkdownCache = await readFile(KNOWLEDGE_FILE, "utf8");
  } catch (error) {
    logger.warn({ err: error }, "Portfolio knowledge markdown could not be loaded");
    knowledgeMarkdownCache = "";
  }

  return knowledgeMarkdownCache;
}

function splitKnowledgeMarkdown(markdown: string): KnowledgeChunk[] {
  const headings = Array.from(markdown.matchAll(/^#{2,3}\s+(.+)$/gm));

  if (headings.length === 0) {
    return markdown.trim()
      ? [{ title: "Portfolio knowledge", content: markdown.trim() }]
      : [];
  }

  return headings
    .map((heading, index) => {
      const start = heading.index ?? 0;
      const end = index + 1 < headings.length ? headings[index + 1]?.index ?? markdown.length : markdown.length;
      const title = heading[1]?.trim() ?? `Section ${index + 1}`;
      const content = markdown.slice(start, end).trim();
      return { title, content };
    })
    .filter((chunk) => chunk.content.length > 0);
}

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter(
    (token) => token.length > 1 && !STOP_WORDS.has(token),
  );
}

function retrieveKnowledgeChunks(
  question: string,
  chunks: KnowledgeChunk[],
  limit = 5,
): KnowledgeChunk[] {
  if (chunks.length === 0) {
    return [];
  }

  const queryTokens = new Set(tokenize(question));
  const scored = chunks.map((chunk) => {
    const chunkTokens = tokenize(`${chunk.title} ${chunk.content}`);
    let score = 0;

    for (const token of chunkTokens) {
      if (queryTokens.has(token)) {
        score += chunk.title.toLowerCase().includes(token) ? 3 : 1;
      }
    }

    const lowerQuestion = question.toLowerCase();
    const lowerChunk = `${chunk.title} ${chunk.content}`.toLowerCase();
    if (lowerQuestion.includes("contact") || lowerQuestion.includes("email") || lowerQuestion.includes("hire") || lowerQuestion.includes("संपर्क")) {
      if (lowerChunk.includes("contact") || lowerChunk.includes("availability")) score += 8;
    }
    if (lowerQuestion.includes("project") || lowerQuestion.includes("प्रोजेक्ट")) {
      if (lowerChunk.includes("project") || lowerChunk.includes("selected client work")) score += 5;
    }
    if (lowerQuestion.includes("service") || lowerQuestion.includes("pricing") || lowerQuestion.includes("सेवा")) {
      if (lowerChunk.includes("service") || lowerChunk.includes("working style")) score += 5;
    }
    if (lowerQuestion.includes("experience") || lowerQuestion.includes("intern") || lowerQuestion.includes("अनुभव")) {
      if (lowerChunk.includes("experience") || lowerChunk.includes("software engineer")) score += 5;
    }

    return { chunk, score };
  });

  const selected = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.chunk);

  if (selected.length > 0) {
    return selected;
  }

  return chunks
    .filter((chunk) =>
      ["profile", "contact", "services", "working style"].some((term) =>
        chunk.title.toLowerCase().includes(term),
      ),
    )
    .slice(0, 3);
}

export async function answerPortfolioQuestion(
  question: string,
  visitorSessionId: string,
): Promise<ChatAnswer> {
  const context = await buildContext(question);
  const startedAt = Date.now();

  let result: ChatAnswer;
  const modelName = process.env.CHAT_MODEL ?? "gemini-2.5-flash";
  const apiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GEMINI_API_KEY?.trim() ||
    "";

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: modelName });

      const prompt = [
        "You are Anirudh Sharma's portfolio assistant.",
        "Answer in the same language as the user's question, using natural concise language.",
        "Only answer using the retrieved portfolio knowledge and structured context below.",
        "If the context does not contain the answer, say that directly and suggest contacting Anirudh.",
        "Do not invent pricing, timelines, client details, metrics, or availability.",
        "For pricing or exact timelines, explain that they depend on scope and recommend a discovery call.",
        "Return plain text only.",
        "Retrieved portfolio knowledge:",
        context.knowledgeChunks
          .map((chunk) => `### ${chunk.title}\n${chunk.content}`)
          .join("\n\n"),
        "Structured portfolio context:",
        context.structuredContext,
        "Question:",
        question,
      ].join("\n\n");

      const generated = await model.generateContent(prompt);
      const answer = generated.response.text().trim();

      if (!answer) {
        throw new Error("Gemini returned an empty answer");
      }

      result = {
        answer,
        confidence: 0.86,
        sources: buildSources(question, context.knowledgeChunks),
        model: modelName,
      };
    } catch (error) {
      logger.warn({ err: error }, "Gemini chat generation failed; using fallback answer");
      result = buildFallbackAnswer(question, context.knowledgeChunks);
    }
  } else {
    result = buildFallbackAnswer(question, context.knowledgeChunks);
  }

  await persistChat(visitorSessionId, question, result, Date.now() - startedAt);
  return result;
}

export async function recordChatFeedback(
  messageId: string,
  feedback: "UP" | "DOWN",
  note?: string,
) {
  await prisma.chatMessage.update({
    where: { id: messageId },
    data: {
      feedback,
    },
  });

  if (note?.trim()) {
    logger.info({ messageId, feedback, note }, "Chat feedback note received");
  }
}

export async function reindexRagDocuments() {
  const [profile, skills, projects, experience, services, knowledgeMarkdown] = await Promise.all([
    getPublicProfile(),
    getPublicSkillsGrouped(),
    getPublicProjects(),
    getPublicExperience(),
    getPublicServices(),
    loadKnowledgeMarkdown(),
  ]);

  const docs = [
    {
      sourceType: "profile",
      sourceId: "primary",
      title: "Profile",
      content: JSON.stringify(profile),
    },
    {
      sourceType: "skills",
      sourceId: "all",
      title: "Skills",
      content: JSON.stringify(skills),
    },
    {
      sourceType: "projects",
      sourceId: "all",
      title: "Projects",
      content: JSON.stringify(projects),
    },
    {
      sourceType: "experience",
      sourceId: "all",
      title: "Experience",
      content: JSON.stringify(experience),
    },
    {
      sourceType: "services",
      sourceId: "all",
      title: "Services",
      content: JSON.stringify(services),
    },
    {
      sourceType: "markdown",
      sourceId: "portfolio-knowledge",
      title: "Portfolio Knowledge Markdown",
      content: knowledgeMarkdown,
    },
  ].filter((document) => document.content.length > 0);

  for (const document of docs) {
    const record = await prisma.ragDocument.upsert({
      where: {
        sourceType_sourceId: {
          sourceType: document.sourceType,
          sourceId: document.sourceId,
        },
      },
      update: {
        title: document.title,
        content: document.content,
      },
      create: {
        sourceType: document.sourceType,
        sourceId: document.sourceId,
        title: document.title,
        content: document.content,
      },
    });

    await prisma.ragChunk.deleteMany({ where: { documentId: record.id } });
    const chunks =
      document.sourceType === "markdown"
        ? splitKnowledgeMarkdown(document.content).map((chunk) => `${chunk.title}\n${chunk.content}`)
        : chunkText(document.content, 500);

    for (let index = 0; index < chunks.length; index += 1) {
      const text = chunks[index] ?? "";
      await prisma.ragChunk.create({
        data: {
          documentId: record.id,
          chunkIndex: index,
          text,
          metadata: {
            sourceType: document.sourceType,
            sourceId: document.sourceId,
          },
        },
      });
    }
  }

  return {
    documents: docs.length,
  };
}

async function buildContext(question: string): Promise<PortfolioContext> {
  const [profile, skills, projects, experience, services, knowledgeMarkdown] = await Promise.all([
    getPublicProfile(),
    getPublicSkillsGrouped(),
    getPublicProjects({ limit: 6 }),
    getPublicExperience(),
    getPublicServices(),
    loadKnowledgeMarkdown(),
  ]);

  const knowledgeChunks = retrieveKnowledgeChunks(question, splitKnowledgeMarkdown(knowledgeMarkdown));

  return {
    structuredContext: JSON.stringify({ profile, skills, projects, experience, services }),
    knowledgeChunks,
  };
}

async function persistChat(
  visitorSessionId: string,
  question: string,
  result: ChatAnswer,
  latencyMs: number,
) {
  try {
    const existingConversation = await prisma.chatConversation.findFirst({
      where: { visitorSessionId },
      orderBy: { createdAt: "desc" },
    });

    const conversation = existingConversation
      ? await prisma.chatConversation.update({
          where: { id: existingConversation.id },
          data: { updatedAt: new Date() },
        })
      : await prisma.chatConversation.create({
          data: {
            visitorSessionId,
          },
        });

    await prisma.chatMessage.create({
      data: {
        conversationId: conversation.id,
        role: "user",
        content: question,
      },
    });

    const assistantMessage = await prisma.chatMessage.create({
      data: {
        conversationId: conversation.id,
        role: "assistant",
        content: result.answer,
        confidence: result.confidence,
        sources: result.sources,
        model: result.model,
        latencyMs,
      },
    });

    result.assistantMessageId = assistantMessage.id;
  } catch (error) {
    logger.warn({ err: error }, "Failed to persist chat conversation");
  }
}

function buildSources(question: string, knowledgeChunks: KnowledgeChunk[]): string[] {
  return Array.from(
    new Set([
      ...inferSources(question),
      ...knowledgeChunks.slice(0, 3).map((chunk) => `portfolio-knowledge:${chunk.title}`),
    ]),
  );
}

function inferSources(question: string): string[] {
  const q = question.toLowerCase();
  const sources = ["profile"];

  if (q.includes("project") || q.includes("प्रोजेक्ट")) {
    sources.push("projects");
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("स्किल")) {
    sources.push("skills");
  }
  if (q.includes("experience") || q.includes("intern") || q.includes("अनुभव")) {
    sources.push("experience");
  }
  if (q.includes("service") || q.includes("hire") || q.includes("सेवा")) {
    sources.push("services");
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("संपर्क")) {
    sources.push("profile.contact");
  }

  return Array.from(new Set(sources));
}

function buildFallbackAnswer(question: string, knowledgeChunks: KnowledgeChunk[]): ChatAnswer {
  return {
    answer: fallbackAnswer(question, knowledgeChunks),
    confidence: 0.64,
    sources: buildSources(question, knowledgeChunks),
    model: "rule-based-fallback",
  };
}

function getConfiguredContactAnswer(): string {
  const email = process.env.PORTFOLIO_CONTACT_EMAIL?.trim();
  const phone = process.env.PORTFOLIO_CONTACT_PHONE?.trim();
  const linkedIn = process.env.PORTFOLIO_CONTACT_LINKEDIN?.trim();
  const contactParts: string[] = [];

  if (email) {
    contactParts.push(`email at ${email}`);
  }

  if (phone) {
    contactParts.push(`call ${phone}`);
  }

  if (linkedIn) {
    contactParts.push(`connect via LinkedIn at ${linkedIn}`);
  }

  if (contactParts.length === 0) {
    return "You can reach Anirudh at anirudh7371@gmail.com or through the contact page.";
  }

  return `You can reach Anirudh by ${contactParts.join(", ")}.`;
}

function fallbackAnswer(question: string, knowledgeChunks: KnowledgeChunk[]): string {
  const q = question.toLowerCase();
  const isHindi = /[\u0900-\u097F]/.test(question);

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("संपर्क")) {
    return isHindi
      ? "आप अनिरुद्ध से anirudh7371@gmail.com पर email कर सकते हैं या contact page के माध्यम से संपर्क कर सकते हैं।"
      : getConfiguredContactAnswer();
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("स्किल")) {
    return isHindi
      ? "अनिरुद्ध AI/ML और full-stack engineering में काम करते हैं, जिनमें Deep Learning, NLP, Generative AI, TensorFlow, Scikit-learn, LangChain, Python, Next.js, React, TypeScript, Docker और PostgreSQL शामिल हैं।"
      : "Anirudh works across AI/ML and full-stack engineering, including Deep Learning, NLP, Generative AI, TensorFlow, Scikit-learn, LangChain, Python, Next.js, React, TypeScript, Docker, and PostgreSQL.";
  }

  if (q.includes("project") || q.includes("प्रोजेक्ट")) {
    return isHindi
      ? "मुख्य projects में AI Interviewer, FinWise, BandGap-IN, BioThrust, NanoParallelDaily, Legal Document Demystifier और autonomous parking reinforcement-learning simulation शामिल हैं।"
      : "Highlighted projects include AI Interviewer, FinWise, BandGap-IN, BioThrust, NanoParallelDaily, Legal Document Demystifier, and an autonomous parking reinforcement-learning simulation.";
  }

  if (q.includes("experience") || q.includes("intern") || q.includes("अनुभव")) {
    return isHindi
      ? "अनिरुद्ध Kulicke & Soffa Industries में Software Engineer 1 और independent freelance developer हैं। उन्होंने CodeBiceps में AI Engineer, KuppiSmart में ML/AI Developer और MyPerro में R&D Intern के रूप में भी काम किया है।"
      : "Anirudh is a Software Engineer 1 at Kulicke & Soffa Industries and an independent freelance developer. He has also interned as an AI Engineer at CodeBiceps, an ML/AI Developer at KuppiSmart, and an R&D Intern at MyPerro.";
  }

  if (q.includes("service") || q.includes("hire") || q.includes("pricing") || q.includes("सेवा")) {
    return isHindi
      ? "अनिरुद्ध full-stack web platforms और redesigns, applied AI और agentic systems, data/scientific dashboards, तथा cloud deployments और migrations प्रदान करते हैं। pricing और timeline scope पर निर्भर करते हैं, इसलिए contact page से discovery call सबसे अच्छा अगला कदम है।"
      : "Anirudh offers full-stack web platforms and redesigns, applied AI and agentic systems, data and scientific dashboards, and cloud deployments or migrations. Pricing and timeline depend on scope, so the best next step is a discovery call through the contact page.";
  }

  if (isHindi) {
    return "मैं अनिरुद्ध के projects, skills, experience, services और contact details के बारे में verified portfolio knowledge से जवाब दे सकता हूँ। कृपया थोड़ा और specific सवाल पूछें।";
  }

  const excerpt = knowledgeChunks[0]?.content.replace(/^#{2,3}\s+/gm, "").slice(0, 420);
  if (excerpt) {
    return `I can answer from Anirudh's verified portfolio knowledge. ${excerpt}${excerpt.length >= 420 ? "…" : ""}`;
  }

  return "I can help with Anirudh's profile, projects, skills, experience, services, and contact details. Ask a specific question and I will answer from portfolio context only.";
}

function chunkText(text: string, chunkSize: number): string[] {
  const chunks: string[] = [];
  let index = 0;

  while (index < text.length) {
    chunks.push(text.slice(index, index + chunkSize));
    index += chunkSize;
  }

  return chunks;
}
