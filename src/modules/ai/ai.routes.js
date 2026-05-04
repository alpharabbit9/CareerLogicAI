import express from "express";
import authMiddleware from "../../middleware/auth.middleware.js";
import upload from "../../middleware/upload.middleware.js";
import { createFromUpload, uploadResume } from "./ai.controller.js";

import {
  analyzeResume,
  applyTailor,
  fullAnalysis,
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

router.post(
  "/analyze-resume",
  analyzeResume
);

router.post(
  "/full-analysis",
  fullAnalysis
);

router.post(
  "/upload-resume",
  upload.single("resume"),
  uploadResume
);


router.post(
  "/from-upload",
  createFromUpload
);

export default router;