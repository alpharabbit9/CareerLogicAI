import groq from "../../config/groq.js";
import { buildSummaryPrompt, buildTailorPrompt } from "./prompt.service.js";
import Resume from "../resumes/resume.model.js";

/**
 * Utility: Extract and parse JSON safely from AI response
 */
const extractJSON = (text) => {
  try {
    // Remove markdown wrappers like ```json ```
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Extract JSON block
    const match = cleaned.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("No JSON found in AI response");
    }

    return JSON.parse(match[0]);
  } catch (err) {
    console.error("❌ RAW AI RESPONSE:\n", text);
    throw new Error("AI response parsing failed");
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