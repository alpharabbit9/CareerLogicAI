import asyncHandler from "../../utils/asyncHandler.js";

import {
  applyTailorService,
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