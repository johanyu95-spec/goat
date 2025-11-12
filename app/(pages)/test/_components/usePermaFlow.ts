"use client";
import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useTestStore } from "@/app/utils/useTestStore";
import permaData from "@/app/data/perma.json";
import { flattenQuestions } from "@/app/utils/flattenQuestions";
import { nextStageAfter } from "@/app/utils/flow";
import { computePermaScores } from "@/app/utils/perma";
import { getNickname } from "@/app/utils/getNickname";

type Stage = "intro" | "permaTest" | "results";
type Question = {
  id: string;
  text: string;
  reverse_score?: boolean;
  options?: string[];
};
type PermaJson = Record<"P" | "E" | "S" | "M" | "A", Question[]>;

export function usePermaFlow() {
  const router = useRouter();
  const {
    currentStage,
    currentIndex,
    setIndex,
    setStage,
    answers,
    saveAnswer,
    setResults,
  } = useTestStore();

  const nickname = useMemo(() => getNickname(), []);

  useEffect(() => {
    if (currentStage === "intro") setStage("permaTest");
  }, [currentStage, setStage]);

  const bundle = useMemo(() => {
    if (currentStage === "permaTest") {
      return { key: "perma", items: flattenQuestions(permaData as PermaJson) };
    }
    return { key: null, items: [] };
  }, [currentStage]);

  const total = bundle.items.length;
  const q = bundle.items[currentIndex];
  const val =
    bundle.key && q?.id
      ? (answers[bundle.key]?.[q.id] as number | undefined)
      : undefined;

  function handleNext() {
    if (currentIndex < total - 1) {
      setIndex(currentIndex + 1);
      return;
    }

    const next = nextStageAfter(currentStage as Stage);
    if (next === "results") {
      const perma = computePermaScores(answers.perma || {});
      setResults({ perma, answersRaw: answers });

      const codeStr = [
        perma.codes?.P,
        perma.codes?.E,
        perma.codes?.S,
        perma.codes?.M,
        perma.codes?.A,
      ]
        .join("")
        .toLowerCase();

      try {
        sessionStorage.setItem("answers", JSON.stringify(answers ?? {}));
        if (nickname && nickname !== "anonymous") {
          sessionStorage.setItem("nickname", nickname);
        }
      } catch {}

      router.push(
        `/result?code=${codeStr}&nickname=${encodeURIComponent(nickname)}`
      );
    } else {
      setStage(next as Stage);
    }
  }

  return {
    currentStage,
    currentIndex,
    total,
    q,
    val,
    bundle,
    handleNext,
    saveAnswer,
    setIndex,
  };
}
