import { describe, expect, it } from "vitest";

import { filterQuizRecords } from "@/lib/quizmaster-data";

describe("QuizMaster empty quiz data", () => {
  it("keeps search and filters empty until real quiz records are supplied", () => {
    expect(filterQuizRecords([], { q: "anything", subject: "any subject", duration: "30" })).toEqual([]);
  });

  it("combines the search, subject, and duration filters on supplied records", () => {
    const record = {
      id: "record-target",
      title: "title target",
      subject: "subject target",
      questionCount: 0,
      durationMinutes: 30,
      totalMarks: 0,
    };

    expect(filterQuizRecords([record], { q: "target", subject: "subject target", duration: "30" })).toEqual([record]);
    expect(filterQuizRecords([record], { q: "missing", subject: "subject target", duration: "30" })).toEqual([]);
  });
});