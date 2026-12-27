export const POINTS_PER_CORRECT = 10;

export type QuizQuestion = {
  question: string;
  options: readonly string[];
  correctIndex: number;
  fact: string;
};

/** Yarışma puanı: her doğru cevap 10 puan, yanlış ve boş cevap 0 puan. */
export function calculateScore(
  questions: readonly QuizQuestion[],
  answers: readonly (number | null | undefined)[],
) {
  let correct = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.correctIndex) correct += 1;
  });
  return { correct, total: questions.length, score: correct * POINTS_PER_CORRECT };
}

export function resultMessage(correct: number, total: number) {
  const ratio = total === 0 ? 0 : correct / total;
  if (ratio === 1) return "Kusursuz! Gerçek bir İstanbul uzmanısın.";
  if (ratio >= 0.7) return "Harika! İstanbul'u çok iyi tanıyorsun.";
  if (ratio >= 0.4) return "Fena değil! Biraz daha keşifle uzman olursun.";
  return "Keşfedecek çok şey var. Sayfaları gez, tekrar dene!";
}
