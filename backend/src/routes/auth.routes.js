import { Router } from "express";

import { notConfigured } from "../middleware/not-configured.js";

const router = Router();
router.post("/login", notConfigured("Authentication"));
router.post("/register", notConfigured("Registration"));
router.post("/logout", notConfigured("Authentication"));

export default router;