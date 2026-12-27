import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quizQuestions } from "@/lib/content";
import { calculateScore, POINTS_PER_CORRECT, resultMessage } from "@/lib/quiz";
import { useSessionScore } from "@/lib/session-score";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/yarisma")({
  head: () => ({
    meta: [
      { title: "İstanbul Bilgi Yarışması — İstanbul'u Keşfet" },
      { name: "description", content: "İstanbul hakkında 10 çoktan seçmeli soru. Her doğru cevap 10 puan; bilgini ölç ve yeni şeyler öğren." },
      { property: "og:title", content: "İstanbul Bilgi Yarışması — İstanbul'u Keşfet" },
      { property: "og:description", content: "İstanbul hakkında 10 çoktan seçmeli soru. Her doğru cevap 10 puan; bilgini ölç ve yeni şeyler öğren." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Yarisma,
});

type Stage = "intro" | "playing" | "done";

function Yarisma() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const { setLastResult } = useSessionScore();

  const total = quizQuestions.length;
  const question = quizQuestions[index];
  const selected = answers[index] ?? null;
  const answered = selected !== null;
  const result = calculateScore(quizQuestions, answers);

  function start() {
    setAnswers([]);
    setIndex(0);
    setStage("playing");
  }

  function choose(option: number) {
    if (answered) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = option;
      return next;
    });
  }

  function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
    } else {
      setLastResult(result);
      setStage("done");
    }
  }

  return (
    <div className="bg-sea">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center px-4 py-12 sm:px-6">
        {stage === "intro" && (
          <div className="rounded-[2rem] bg-card p-8 text-center shadow-card md:p-12">
            <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-sunset text-sunset-foreground">
              <Trophy className="size-8" aria-hidden />
            </span>
            <h1 className="mt-6 text-4xl font-bold md:text-5xl">İstanbul Bilgi Yarışması</h1>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
              {total} çoktan seçmeli soru. Her doğru cevap {POINTS_PER_CORRECT} puan. Hazırsan başlayalım!
            </p>
            <Button onClick={start} size="lg" className="mt-8 h-13 rounded-full bg-sunset px-10 text-base font-semibold text-sunset-foreground shadow-glow hover:bg-sunset/90">
              Yarışmayı Başlat
            </Button>
          </div>
        )}

        {stage === "playing" && question && (
          <div className="rounded-[2rem] bg-card p-6 shadow-card md:p-10">
            <div className="flex items-center justify-between gap-4 text-sm font-semibold">
              <span className="text-muted-foreground">
                Soru {index + 1} / {total}
              </span>
              <span className="rounded-full bg-accent px-3 py-1 text-accent-foreground">{result.score} puan</span>
            </div>
            <Progress value={((index + (answered ? 1 : 0)) / total) * 100} className="mt-4 h-2" />
            <h1 className="mt-8 text-2xl font-bold text-balance md:text-3xl">{question.question}</h1>
            <div className="mt-6 grid gap-3">
              {question.options.map((opt, i) => {
                const isCorrect = i === question.correctIndex;
                const isPicked = i === selected;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={answered}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl border-2 border-border bg-background px-5 py-4 text-left text-base font-medium transition-colors",
                      !answered && "hover:border-turquoise hover:bg-accent",
                      answered && isCorrect && "border-success bg-success/10",
                      answered && isPicked && !isCorrect && "border-destructive bg-destructive/10",
                      answered && !isCorrect && !isPicked && "opacity-60",
                    )}
                  >
                    <span>{opt}</span>
                    {answered && isCorrect && <CheckCircle2 className="size-5 shrink-0 text-success" aria-label="Doğru cevap" />}
                    {answered && isPicked && !isCorrect && <XCircle className="size-5 shrink-0 text-destructive" aria-label="Yanlış cevap" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="mt-6 rounded-2xl bg-secondary p-5" role="status">
                <p className="font-display text-lg font-bold">
                  {selected === question.correctIndex ? `Doğru! +${POINTS_PER_CORRECT} puan` : "Yanlış cevap"}
                </p>
                <p className="mt-1 text-muted-foreground">{question.fact}</p>
              </div>
            )}
            <div className="mt-6 flex justify-end">
              <Button onClick={next} disabled={!answered} size="lg" className="h-12 rounded-full px-8 text-base">
                {index + 1 < total ? "Sonraki Soru" : "Sonucu Gör"}
              </Button>
            </div>
          </div>
        )}

        {stage === "done" && (
          <div className="rounded-[2rem] bg-card p-8 text-center shadow-card md:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Puanın</p>
            <p className="mt-2 font-display text-7xl font-extrabold text-primary md:text-8xl">{result.score}</p>
            <p className="mt-2 text-muted-foreground">
              {total} sorudan {result.correct} doğru
            </p>
            <h1 className="mx-auto mt-6 max-w-md text-2xl font-bold text-balance md:text-3xl">
              {resultMessage(result.correct, total)}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
              Puanların üyelik sistemi açıldığında hesabına kaydedilecek ve liderlik tablosunda yer alacak.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={start} size="lg" className="h-12 rounded-full bg-sunset px-8 text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
                <RotateCcw className="size-4" /> Tekrar Oyna
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-8 text-base">
                <Link to="/liderlik-tablosu">Liderlik Tablosu</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
