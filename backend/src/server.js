import "dotenv/config";

import express from "express";

import { getServerConfig } from "./config/env.js";
import apiRoutes from "./routes/api.routes.js";

const app = express();
const { port } = getServerConfig();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use("/api", apiRoutes);
app.use((_request, response) => {
  response.status(404).json({ error: "API endpoint not found." });
});
app.use((error, _request, response, _next) => {
  console.error("Unhandled API error:", error instanceof Error ? error.message : "Unknown error");
  response.status(500).json({ error: "The API could not complete this request." });
});

app.listen(port, () => {
  console.info(`QuizMaster API listening on port ${port}`);
});