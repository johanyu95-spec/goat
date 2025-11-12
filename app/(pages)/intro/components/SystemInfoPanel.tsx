"use client";
import React from "react";
import { SystemInfo } from "../hooks/useSystemInfo";

export default function SystemInfoPanel({ info }: { info: SystemInfo }) {
  return (
    <div className="system-info-grid">
      <div className="port-info dim-note">
        브라우저: {info.userAgent} | 플랫폼: {info.platform}
      </div>
      <div className="port-info dim-note">
        언어: {info.language} | 시간대: {info.timezone}
      </div>
      <div className="port-info dim-note">
        화면: {info.screenRes} | 날짜: {info.currentDate}
      </div>
    </div>
  );
}
