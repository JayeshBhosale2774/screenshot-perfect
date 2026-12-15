import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Quiz records"));
router.post("/", notConfigured("Quiz records"));
router.get("/:id", notConfigured("Quiz records"));
router.put("/:id", notConfigured("Quiz records"));
router.delete("/:id", notConfigured("Quiz records"));

export default router;