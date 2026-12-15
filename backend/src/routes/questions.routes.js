import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Question records"));
router.post("/", notConfigured("Question records"));
router.get("/:id", notConfigured("Question records"));
router.put("/:id", notConfigured("Question records"));
router.delete("/:id", notConfigured("Question records"));

export default router;