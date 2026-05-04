import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import {
    createResume,
    getUserResumes,
    getSingleResume,
    updateResume,
    deleteResume,
    updateSummary,
    addSkill,
    addExperience,
    updateExperience,
    deleteExperience,
} from "./resume.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createResume);

router.get("/", getUserResumes);

router.get("/:id", getSingleResume);

router.patch("/:id", updateResume);

router.patch(
    "/:id/summary",
    updateSummary
);

router.post(
  "/:id/skills",
  addSkill
);


router.post(
  "/:id/experience",
  addExperience
);

router.patch(
  "/:id/experience/:experienceId",
  updateExperience
);

router.delete(
  "/:id/experience/:experienceId",
  deleteExperience
);


router.delete("/:id", deleteResume);

export default router;