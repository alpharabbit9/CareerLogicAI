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


export const buildATSAnalysisPrompt = (
  resume,
  jobDescription
) => {
  const experienceText = resume.experience
    .map((exp) => {
      return `
Company: ${exp.company}
Role: ${exp.position}
${(exp.bullets || []).join("\n")}
`;
    })
    .join("\n");

  return `
You are an ATS (Applicant Tracking System) expert.

Analyze how well this resume matches the job description.

JOB DESCRIPTION:
${jobDescription}

RESUME:
Summary:
${resume.summary}

Experience:
${experienceText}

---

RETURN STRICT JSON:

{
  "score": number (0-100),
  "missingKeywords": ["keyword1", "keyword2"],
  "strengths": ["point1", "point2"],
  "improvements": ["point1", "point2"]
}

IMPORTANT:
- Only JSON
- No explanation
- No markdown
`;
};



export const buildResumeParserPrompt = (text) => {
  return `
You are an expert resume parser.

Extract structured information from the resume.

RESUME TEXT:
${text}

---

RETURN STRICT JSON:

{
  "title": "string",
  "summary": "string",

  "skills": [
    { "name": "string", "level": "string" }
  ],

  "experience": [
    {
      "company": "string",
      "position": "string",
      "bullets": ["string"],
      "skillsUsed": ["string"]
    }
  ],

  "education": [
    {
      "institution": "string",
      "degree": "string",
      "fieldOfStudy": "string"
    }
  ],

  "projects": [
    {
      "name": "string",
      "description": "string",
      "technologies": ["string"],
      "bullets": ["string"]
    }
  ]
}

Keep the response concise. Limit bullets to max 5 per experience.

IMPORTANT:
- Only JSON
- No explanation
- Keep response concise

LIMITS:
- Max 8 skills
- Max 2 experiences
- Max 4 bullets per experience
- Max 2 projects
- Keep descriptions short (1 line)
`;
};