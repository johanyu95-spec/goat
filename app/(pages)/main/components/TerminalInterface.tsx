"use client";
import React from "react";
import { SystemInfo } from "@/app/hooks/useSystemInfo";

interface TerminalInterfaceProps {
  nickname: string;
  setNickname: (value: string) => void;
  systemInfo: SystemInfo;
  currentTime: string;
  onSubmit: () => void;
}

export default function TerminalInterface({
  nickname,
  setNickname,
  systemInfo,
  currentTime,
  onSubmit,
}: TerminalInterfaceProps) {
  return (
    <section className="crt-content-fixed">
      <div className="enhanced-input-panel space-y-4">
        <div className="port-title crt-text-strong">
          접속 터미널이 열렸습니다.
        </div>
        <div className="port-subtitle dim-note">reality terminal v0.01.1</div>

        <div className="space-y-2">
          <label className="port-label crt-text-strong">
            닉네임을 입력해주세요
          </label>
          <input
            className="port-input crt-text-strong w-full px-4 py-3"
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임을_입력하세요..."
            autoFocus
          />
        </div>

        <button
          className={`port-button w-full px-6 py-3 transition-all ${
            nickname.trim()
              ? "btn-active crt-text-glow-hover crt-text-strong"
              : "btn-disabled"
          }`}
          onClick={onSubmit}
        >
          {nickname.trim() ? "[연결하기]" : "[입력_대기_중]"}
        </button>
      </div>

      <div className="system-info-grid">
        <div className="port-info dim-note">
          브라우저: {systemInfo.userAgent} | 플랫폼: {systemInfo.platform}
        </div>
        <div className="port-info dim-note">
          언어: {systemInfo.language} | 시간대: {systemInfo.timezone}
        </div>
        <div className="port-info dim-note">
          화면: {systemInfo.screenRes} | 날짜: {systemInfo.currentDate}
        </div>
      </div>

      <div className="port-terminal crt-text-strong crt-flicker-slow">
        사용자@현실:{currentTime}$ <span className="crt-cursor">█</span>
      </div>
    </section>
  );
}
