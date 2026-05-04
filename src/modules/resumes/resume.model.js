import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  company: String,
  position: String,
  location: String,
  startDate: String,
  endDate: String,
  currentlyWorking: Boolean,
  bullets: {
    type: [String],
    default: [],
  },
  skillsUsed: {
    type: [String],
    default: [],
  },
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
  name: String, // 🔥 changed from title → name
  description: String,
  technologies: {
    type: [String],
    default: [],
  },
  githubLink: String,
  liveLink: String,
  bullets: {
    type: [String],
    default: [],
  },
});

const skillSchema = new mongoose.Schema({
  name: String,
  level: String, // beginner/intermediate/advanced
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

    summary: String,

    experience: {
      type: [experienceSchema],
      default: [],
    },

    education: {
      type: [educationSchema],
      default: [],
    },

    projects: {
      type: [projectSchema],
      default: [],
    },

    skills: {
      type: [skillSchema],
      default: [],
    },

    certifications: {
      type: [String],
      default: [],
    },

    languages: {
      type: [String],
      default: [],
    },

    atsData: {
      score: Number,
      missingKeywords: {
        type: [String],
        default: [],
      },
      matchedKeywords: {
        type: [String],
        default: [],
      },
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

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;