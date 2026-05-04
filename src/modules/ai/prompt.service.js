export const buildSummaryPrompt = (
  data
) => {
  return `
You are a professional resume writer.

Generate a concise and ATS-friendly professional summary.

Candidate Information:
- Job Title: ${data.jobTitle}
- Experience Level: ${data.experienceLevel}
- Skills: ${data.skills.join(", ")}

Rules:
- Keep it under 80 words
- Make it professional
- ATS optimized
- Strong and confident tone
- No bullet points
- Output ONLY the summary text
`;
};


export const buildTailorPrompt = (resume, jobDescription) => {
  const experiencesText = resume.experience
    .map((exp, index) => {
      return `
Experience ${index + 1} (ID: ${exp._id})
Company: ${exp.company}
Role: ${exp.position}
Bullets:
${(exp.bullets || []).map((b) => `- ${b}`).join("\n")}
`;
    })
    .join("\n");

  return `
You are an expert resume optimizer and ATS specialist.

Your task is to tailor the resume based on the job description.

JOB DESCRIPTION:
${jobDescription}

RESUME DATA:

Summary:
${resume.summary || ""}

Experiences:
${experiencesText}

---

INSTRUCTIONS:

1. Improve the summary to match the job description.
2. Improve each experience bullet to:
   - include relevant keywords
   - be impactful and measurable
   - sound professional

---

OUTPUT FORMAT (STRICT JSON):

{
  "summary": "improved summary here",
  "experiences": [
    {
      "experienceId": "ID_HERE",
      "bullets": ["bullet 1", "bullet 2"]
    }
  ]
}
`;
};