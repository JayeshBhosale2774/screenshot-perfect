import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Quiz attempts"));
router.post("/", notConfigured("Quiz attempts"));
router.get("/:id", notConfigured("Quiz attempts"));

export default router;