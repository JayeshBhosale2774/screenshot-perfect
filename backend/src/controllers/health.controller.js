export function getHealth(_request, response) {
  response.json({
    status: "ok",
    database: "not connected",
    message: "QuizMaster API is running without configured data storage.",
  });
}