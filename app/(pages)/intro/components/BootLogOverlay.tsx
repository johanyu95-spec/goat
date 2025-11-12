"use client";
import React, { useEffect, useMemo, useState, KeyboardEvent } from "react";

export interface BootLogOverlayProps {
  onDone: () => void;
  duration?: number;
}

export default function BootLogOverlay({
  onDone,
  duration = 3200,
}: BootLogOverlayProps) {
  const [linesShown, setLinesShown] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  const lines = useMemo(
    () => [
      { text: ">> 현실 접속 프로토콜 초기화 중...", delay: 300 },
      { text: ">> 의식 경계선 캘리브레이션 완료...", delay: 650 },
      { text: ">> 현실 인식 레이어 동기화 중...", delay: 1000 },
      { text: ">> 잠재의식 신호를 의식층으로 전송...", delay: 1400 },
      { text: ">> 자아 참조 루프 무결성 확인...", delay: 1750 },
      { text: ">> 현실 접속 준비 완료 - 식별자 입력 대기 중...", delay: 2100 },
      { text: "[ 완료 ] 현실 핸드셰이크 성공. 사용자 대기 중.", delay: 2500 },
    ],
    []
  );

  useEffect(() => {
    let mounted = true;
    const timeouts: number[] = [];

    lines.forEach((_, i) => {
      const t = window.setTimeout(() => {
        if (mounted) setLinesShown((n) => Math.min(n + 1, lines.length));
      }, lines[i].delay);
      timeouts.push(t);
    });

    const end = window.setTimeout(() => {
      if (mounted) {
        setFinished(true);
        setTimeout(onDone, 350);
      }
    }, Math.max(duration, lines[lines.length - 1].delay + 250));

    return () => {
      mounted = false;
      timeouts.forEach((id) => clearTimeout(id));
      clearTimeout(end);
    };
  }, [lines, duration, onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent | any) => {
      if (e.key === "Enter") {
        setFinished(true);
        setTimeout(onDone, 150);
      }
    };
    window.addEventListener("keydown", onKey as any);
    return () => window.removeEventListener("keydown", onKey as any);
  }, [onDone]);

  return (
    <div
      className={`bootlog-overlay ${finished ? "bootlog-hide" : ""}`}
      onClick={() => {
        setFinished(true);
        setTimeout(onDone, 150);
      }}
      role="presentation"
    >
      <div className="bootlog-panel">
        {lines.slice(0, linesShown).map((l, i) => (
          <div className="bootlog-line" key={i}>
            <span className="bootlog-caret">▸</span> {l.text}
          </div>
        ))}
        {linesShown < lines.length && <div className="bootlog-cursor">█</div>}
        <div className="bootlog-hint">ENTER 키 또는 클릭하여 건너뛰기</div>
      </div>
    </div>
  );
}
