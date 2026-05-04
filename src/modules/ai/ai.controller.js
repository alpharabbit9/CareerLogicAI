import asyncHandler from "../../utils/asyncHandler.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParseModule = require("pdf-parse");

const pdfParse =
  pdfParseModule.default || pdfParseModule;

import { parseResumeWithAI } from "./ai.service.js";

import {
  analyzeResumeService,
  applyTailorService,
  fullAnalysisService,
  generateSummaryService,
  tailorResumeService,
} from "./ai.service.js";

export const generateSummary =
  asyncHandler(async (req, res) => {
    const summary =
      await generateSummaryService(
        req.body
      );

    res.status(200).json({
      success: true,
      data: {
        summary,
      },
    });
  });



export const tailorResume =
  asyncHandler(async (req, res) => {
    const { resumeId, jobDescription } =
      req.body;

    const result =
      await tailorResumeService(
        req.user.userId,
        resumeId,
        jobDescription
      );

    res.status(200).json({
      success: true,
      data: result,
    });
  });


export const applyTailor =
  asyncHandler(async (req, res) => {
    const updated =
      await applyTailorService(
        req.user.userId,
        req.body
      );

    res.status(200).json({
      success: true,
      data: updated,
    });
  });

export const analyzeResume =
  asyncHandler(async (req, res) => {
    const { resumeId, jobDescription } =
      req.body;

    const result =
      await analyzeResumeService(
        req.user.userId,
        resumeId,
        jobDescription
      );

    res.status(200).json({
      success: true,
      data: result,
    });
  });


export const fullAnalysis =
  asyncHandler(async (req, res) => {
    const { resumeId, jobDescription } =
      req.body;

    const result =
      await fullAnalysisService(
        req.user.userId,
        resumeId,
        jobDescription
      );

    res.status(200).json({
      success: true,
      data: result,
    });
  });


export const uploadResume = asyncHandler(
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    // 1. Extract text
    const data = await pdfParse(req.file.buffer);
    const text = data.text;

    // 🔥 LIMIT INPUT SIZE
    const MAX_CHARS = 6000;

    const trimmedText =
      text.length > MAX_CHARS
        ? text.slice(0, MAX_CHARS)
        : text;

    // 2. Send to AI
    const parsed = await parseResumeWithAI(trimmedText);

    res.status(200).json({
      success: true,
      data: parsed,
    });
  }
);



export const createFromUpload = asyncHandler(
  async (req, res) => {
    const {
      title,
      summary,
      experience,
      skills,
      education,
      projects,
    } = req.body;

    const resume = await Resume.create({
      userId: req.user.userId,
      title: title || "Uploaded Resume",
      summary,
      experience,
      skills,
      education,
      projects,
    });

    res.status(201).json({
      success: true,
      data: resume,
    });
  }
);