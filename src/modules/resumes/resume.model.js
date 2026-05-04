import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  company: String,

  position: String,

  location: String,

  startDate: String,

  endDate: String,

  currentlyWorking: Boolean,

  bullets: [String],

  skillsUsed: [String],
});

const educationSchema = new mongoose.Schema({
  institution: String,

  degree: String,

  fieldOfStudy: String,

  startDate: String,

  endDate: String,

  cgpa: String,
});

const projectSchema = new mongoose.Schema({
  title: String,

  description: String,

  technologies: [String],

  githubLink: String,

  liveLink: String,

  bullets: [String],
});

const skillSchema = new mongoose.Schema({
  name: String,

  level: String,
});

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    template: {
      type: String,
      default: "modern",
    },

    personalInfo: {
      fullName: String,

      email: String,

      phone: String,

      location: String,

      linkedin: String,

      github: String,

      portfolio: String,
    },

    summary: {
      type: String,
    },

    experience: [experienceSchema],

    education: [educationSchema],

    projects: [projectSchema],

    skills: [skillSchema],

    certifications: [String],

    languages: [String],

    atsData: {
      score: Number,

      missingKeywords: [String],

      matchedKeywords: [String],
    },

    aiMetadata: {
      lastGeneratedAt: Date,

      aiVersion: String,
    },
  },
  {
    timestamps: true,
  }
);

const Resume = mongoose.model(
  "Resume",
  resumeSchema
);

export default Resume;