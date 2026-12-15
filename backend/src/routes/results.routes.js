import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Quiz results"));
router.get("/:id", notConfigured("Quiz results"));

export default router;