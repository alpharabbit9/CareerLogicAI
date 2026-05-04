import groq from "../../config/groq.js";
import { buildATSAnalysisPrompt, buildResumeParserPrompt, buildSummaryPrompt, buildTailorPrompt } from "./prompt.service.js";
import Resume from "../resumes/resume.model.js";

/**
 * Utility: Extract and parse JSON safely from AI response
 */
export const extractJSON = (text) => {
  try {
    // Remove markdown
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON found");
    }

    const jsonString = cleaned.slice(start, end + 1);

    return JSON.parse(jsonString);
  } catch (err) {
    console.error("❌ RAW AI RESPONSE:\n", text);

    // 🔥 FALLBACK (VERY IMPORTANT)
    return {
      title: "Parsed Resume",
      summary: "",
      skills: [],
      experience: [],
      education: [],
      projects: [],
    };
  }
};

/**
 * AI: Generate Summary
 */
export const generateSummaryService = async (data) => {
  const prompt = buildSummaryPrompt(data);

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 150,
  });

  return completion.choices[0].message.content;
};

/**
 * AI: Tailor Resume based on Job Description
 */
export const tailorResumeService = async (
  userId,
  resumeId,
  jobDescription
) => {
  // 1. Fetch Resume
  const resume = await Resume.findOne({
    _id: resumeId,
    userId,
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  // 2. Build Prompt
  const prompt = buildTailorPrompt(resume, jobDescription);

  // 3. Call AI
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 800,
  });

  const raw = completion.choices[0].message.content;

  // 🔍 Debug (keep for now, remove later)
  console.log("🧠 RAW AI RESPONSE:\n", raw);

  // 4. Parse safely
  const parsed = extractJSON(raw);

  return parsed;
};



export const applyTailorService = async (
  userId,
  data
) => {
  const { resumeId, summary, experiences } =
    data;

  const resume = await Resume.findOne({
    _id: resumeId,
    userId,
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  // 1. Update summary
  if (summary) {
    resume.summary = summary;
  }

  // 2. Update experiences
  if (experiences && experiences.length > 0) {
    experiences.forEach((updatedExp) => {
      const existing =
        resume.experience.id(
          updatedExp.experienceId
        );

      if (existing) {
        existing.bullets =
          updatedExp.bullets;
      }
    });
  }

  await resume.save();

  return resume;
};



export const analyzeResumeService = async (
  userId,
  resumeId,
  jobDescription
) => {
  const resume = await Resume.findOne({
    _id: resumeId,
    userId,
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  const prompt = buildATSAnalysisPrompt(
    resume,
    jobDescription
  );

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

  const raw =
    completion.choices[0].message.content;

  const parsed = extractJSON(raw);

  return parsed;
};



export const fullAnalysisService = async (
  userId,
  resumeId,
  jobDescription
) => {
  // 1. BEFORE SCORE
  const before = await analyzeResumeService(
    userId,
    resumeId,
    jobDescription
  );

  // 2. GET IMPROVEMENTS
  const improvements =
    await tailorResumeService(
      userId,
      resumeId,
      jobDescription
    );

  // 3. APPLY TEMP (in memory, NOT DB)
  const resume = await Resume.findOne({
    _id: resumeId,
    userId,
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  // clone object (IMPORTANT)
  const updatedResume =
    JSON.parse(JSON.stringify(resume));

  // apply summary
  if (improvements.summary) {
    updatedResume.summary =
      improvements.summary;
  }

  // apply experiences
  improvements.experiences.forEach((exp) => {
    const existing =
      updatedResume.experience.find(
        (e) =>
          e._id.toString() ===
          exp.experienceId
      );

    if (existing) {
      existing.bullets = exp.bullets;
    }
  });

  // 4. AFTER SCORE (using updated resume)
  const afterPrompt =
    buildATSAnalysisPrompt(
      updatedResume,
      jobDescription
    );

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: afterPrompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

  const raw =
    completion.choices[0].message.content;

  const after = extractJSON(raw);

  return {
    before,
    after,
    improvements,
  };
};


export const parseResumeWithAI = async (
  text
) => {
  const prompt =
    buildResumeParserPrompt(text);

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      max_tokens: 1500,
    });

  const raw =
    completion.choices[0].message.content;

  const parsed = extractJSON(raw);

  return parsed;
};