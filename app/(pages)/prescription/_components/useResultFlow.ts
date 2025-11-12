"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  getCachedResultId,
  setCachedResultId,
} from "@/app/result/utils/getCachedResultId";
import { readAnswersFromSession } from "@/app/result/utils/sessionAnswers";
import { patchComment } from "@/app/result/utils/patchComment";

export function useResultFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const STORAGE_KEY = "mx:psych:v1:state";

  const [prescription, setPrescription] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<any>({});
  const [resultId, setResultId] = useState<number | null>(null);
  const [commentText, setCommentText] = useState("");
  const [sending, setSending] = useState(false);
  const [lastSentAt, setLastSentAt] = useState<Date | null>(null);

  const isPostingRef = useRef(false);
  const code = useMemo(
    () => (searchParams.get("code") || "").toUpperCase(),
    [searchParams]
  );
  const nickname = useMemo(() => {
    const fromQuery = searchParams.get("nickname") || "";
    return (
      fromQuery ||
      localStorage.getItem("nickname") ||
      sessionStorage.getItem("nickname") ||
      "anonymous"
    );
  }, [searchParams]);

  // === answers 불러오기 ===
  useEffect(() => {
    const a = readAnswersFromSession(STORAGE_KEY);
    if (a) setAnswers(a);
  }, []);

  // === 초기화 ===
  useEffect(() => {
    if (!code) {
      router.replace("/test");
      return;
    }
    bootstrap(code);
  }, [code]);

  async function bootstrap(missionCode: string) {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/prescriptions?code=${encodeURIComponent(missionCode)}`
      );
      if (!res.ok) throw new Error("MISSION DATA NOT FOUND");
      const data = await res.json();
      setPrescription(data);

      const cachedId = getCachedResultId(missionCode);
      if (cachedId) {
        setResultId(cachedId);
        tryRestoreDraft(cachedId);
      } else if (answers && Object.keys(answers).length > 0) {
        await createInitialResult(missionCode);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "SYSTEM ERROR");
    } finally {
      setLoading(false);
    }
  }

  async function createInitialResult(missionCode: string) {
    if (isPostingRef.current) return;
    isPostingRef.current = true;
    try {
      const payload = { answers, code: missionCode, nickname, name: nickname };
      const resp = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) throw new Error("FAILED TO CREATE RESULT");

      const json = await resp.json();
      const id = json?.data?.id;
      if (!id) throw new Error("INVALID RESULT ID");
      setResultId(id);
      setCachedResultId(missionCode, id);
      tryRestoreDraft(id);
    } finally {
      isPostingRef.current = false;
    }
  }

  const tryRestoreDraft = (rid: number) => {
    const cached = localStorage.getItem(`result:${rid}:comment`);
    if (cached) setCommentText(cached);
  };

  const handleSendComment = async () => {
    if (!resultId || !commentText.trim()) return;
    setSending(true);
    try {
      const res = await patchComment(resultId, commentText);
      if (!res.ok) throw new Error("FAILED");
      localStorage.removeItem(`result:${resultId}:comment`);
      setLastSentAt(new Date());
      alert("MISSION REPORT TRANSMITTED");
    } catch {
      localStorage.setItem(`result:${resultId}:comment`, commentText);
      alert("TRANSMISSION FAILED - DATA CACHED LOCALLY");
    } finally {
      setSending(false);
    }
  };

  return {
    loading,
    error,
    prescription,
    resultId,
    commentText,
    setCommentText,
    sending,
    lastSentAt,
    handleSendComment,
  };
}
