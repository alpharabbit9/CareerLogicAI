import asyncHandler from "../../utils/asyncHandler.js";

import {
  createResumeService,
  getUserResumesService,
  getSingleResumeService,
  updateResumeService,
  deleteResumeService,
  updateSummaryService,
  addSkillService,
  deleteExperienceService,
  updateExperienceService,
  addExperienceService,
} from "./resume.service.js";

import {
  createResumeSchema,
  experienceSchema,
} from "./resume.validation.js";

export const createResume = asyncHandler(
  async (req, res) => {
    const validatedData =
      createResumeSchema.parse(req.body);

    const resume =
      await createResumeService(
        req.user.userId,
        validatedData
      );

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      data: resume,
    });
  }
);

export const getUserResumes =
  asyncHandler(async (req, res) => {
    const resumes =
      await getUserResumesService(
        req.user.userId
      );

    res.status(200).json({
      success: true,
      data: resumes,
    });
  });

export const getSingleResume =
  asyncHandler(async (req, res) => {
    const resume =
      await getSingleResumeService(
        req.user.userId,
        req.params.id
      );

    res.status(200).json({
      success: true,
      data: resume,
    });
  });

export const updateResume =
  asyncHandler(async (req, res) => {
    const updatedResume =
      await updateResumeService(
        req.user.userId,
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      data: updatedResume,
    });
  });

  export const updateSummary =
  asyncHandler(async (req, res) => {
    const { summary } = req.body;

    const updatedResume =
      await updateSummaryService(
        req.user.userId,
        req.params.id,
        summary
      );

    res.status(200).json({
      success: true,
      message: "Summary updated successfully",
      data: updatedResume,
    });
  });

  export const addSkill =
  asyncHandler(async (req, res) => {
    const updatedResume =
      await addSkillService(
        req.user.userId,
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Skill added successfully",
      data: updatedResume,
    });
  });


  export const addExperience =
  asyncHandler(async (req, res) => {
    const validatedData =
      experienceSchema.parse(req.body);

    const updatedResume =
      await addExperienceService(
        req.user.userId,
        req.params.id,
        validatedData
      );

    res.status(200).json({
      success: true,
      message:
        "Experience added successfully",
      data: updatedResume,
    });
  });

export const updateExperience =
  asyncHandler(async (req, res) => {
    const updatedResume =
      await updateExperienceService(
        req.user.userId,
        req.params.id,
        req.params.experienceId,
        req.body
      );

    res.status(200).json({
      success: true,
      message:
        "Experience updated successfully",
      data: updatedResume,
    });
  });

export const deleteExperience =
  asyncHandler(async (req, res) => {
    const updatedResume =
      await deleteExperienceService(
        req.user.userId,
        req.params.id,
        req.params.experienceId
      );

    res.status(200).json({
      success: true,
      message:
        "Experience deleted successfully",
      data: updatedResume,
    });
  });

export const deleteResume =
  asyncHandler(async (req, res) => {
    await deleteResumeService(
      req.user.userId,
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });
  });