import { Router } from "express";

import { getHealth } from "../controllers/health.controller.js";
import attemptsRoutes from "./attempts.routes.js";
import authRoutes from "./auth.routes.js";
import leaderboardRoutes from "./leaderboard.routes.js";
import questionsRoutes from "./questions.routes.js";
import quizzesRoutes from "./quizzes.routes.js";
import resultsRoutes from "./results.routes.js";
import studentsRoutes from "./students.routes.js";
import teachersRoutes from "./teachers.routes.js";

const router = Router();
router.get("/health", getHealth);
router.use("/auth", authRoutes);
router.use("/students", studentsRoutes);
router.use("/teachers", teachersRoutes);
router.use("/quizzes", quizzesRoutes);
router.use("/questions", questionsRoutes);
router.use("/attempts", attemptsRoutes);
router.use("/results", resultsRoutes);
router.use("/leaderboard", leaderboardRoutes);

export default router;