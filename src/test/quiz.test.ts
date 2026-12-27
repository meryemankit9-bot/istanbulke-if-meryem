import { describe, expect, it } from "vitest";

import { quizQuestions } from "@/lib/content";
import { calculateScore } from "@/lib/quiz";

describe("Bilgi yarışması puanı", () => {
  it("her doğru cevaba 10 puan verir, yanlış ve boş cevaba puan vermez", () => {
    const questions = [
      { question: "a", options: ["x", "y"], correctIndex: 0, fact: "" },
      { question: "b", options: ["x", "y"], correctIndex: 1, fact: "" },
      { question: "c", options: ["x", "y"], correctIndex: 1, fact: "" },
    ];
    expect(calculateScore(questions, [0, 0, null])).toEqual({ correct: 1, total: 3, score: 10 });
    expect(calculateScore(questions, [0, 1, 1])).toEqual({ correct: 3, total: 3, score: 30 });
  });

  it("her sorunun doğru cevabı seçenekler arasındadır", () => {
    for (const q of quizQuestions) {
      expect(q.options[q.correctIndex]).toBeTruthy();
    }
  });
});
