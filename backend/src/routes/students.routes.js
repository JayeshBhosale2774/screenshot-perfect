import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Student records"));
router.post("/", notConfigured("Student records"));
router.get("/:id", notConfigured("Student records"));
router.put("/:id", notConfigured("Student records"));
router.delete("/:id", notConfigured("Student records"));

export default router;