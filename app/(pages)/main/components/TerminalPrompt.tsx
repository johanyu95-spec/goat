"use client";
export default function TerminalPrompt({
  currentTime,
}: {
  currentTime: string;
}) {
  return (
    <div className="port-terminal crt-text-strong crt-flicker-slow">
      사용자@현실:{currentTime}$ <span className="crt-cursor">█</span>
    </div>
  );
}
