"use client";
import React from "react";

interface InputPanelProps {
  nickname: string;
  setNickname: (v: string) => void;
  onStart: () => void;
}

export default function InputPanel({
  nickname,
  setNickname,
  onStart,
}: InputPanelProps) {
  return (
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
        />
      </div>
      <button
        className={`port-button ${
          nickname.trim() ? "btn-active" : "btn-disabled"
        }`}
        onClick={onStart}
      >
        {nickname.trim() ? "[연결하기]" : "[입력_대기_중]"}
      </button>
    </div>
  );
}
