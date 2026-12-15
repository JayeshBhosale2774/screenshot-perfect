import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.get("/", notConfigured("Teacher records"));
router.post("/", notConfigured("Teacher records"));
router.get("/:id", notConfigured("Teacher records"));
router.put("/:id", notConfigured("Teacher records"));
router.delete("/:id", notConfigured("Teacher records"));

export default router;