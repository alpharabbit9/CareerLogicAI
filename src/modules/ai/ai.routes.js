import express from "express";

import authMiddleware from "../../middleware/auth.middleware.js";

import {
  applyTailor,
  generateSummary,
  tailorResume,
} from "./ai.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post(
  "/generate-summary",
  generateSummary
);

router.post(
  "/tailor-resume",
  tailorResume
);

router.post(
  "/apply-tailor",
  applyTailor
);

export default router;