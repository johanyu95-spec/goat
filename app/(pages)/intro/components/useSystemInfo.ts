"use client";
import { useEffect, useState } from "react";

export interface SystemInfo {
  userAgent: "CHROME" | "FIREFOX" | "UNKNOWN";
  platform: string;
  language: string;
  timezone: string;
  screenRes: string;
  currentTime: string;
  currentDate: string;
}

export function useSystemInfo(): SystemInfo {
  const [info, setInfo] = useState<SystemInfo>({
    userAgent: "UNKNOWN",
    platform: "UNKNOWN",
    language: "",
    timezone: "",
    screenRes: "",
    currentTime: "",
    currentDate: "",
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setInfo((prev) => ({
        ...prev,
        currentTime: now.toTimeString().split(" ")[0],
        currentDate: now.toISOString().split("T")[0],
      }));
    };

    const detectSystem = () => {
      const navAny = navigator as any;
      const platform =
        navAny?.userAgentData?.platform ??
        (navigator.platform || navigator.userAgent || "UNKNOWN");

      setInfo((prev) => ({
        ...prev,
        userAgent: navigator.userAgent.includes("Chrome")
          ? "CHROME"
          : navigator.userAgent.includes("Firefox")
          ? "FIREFOX"
          : "UNKNOWN",
        platform,
        language: (navigator.language || "ko-KR").toUpperCase(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        screenRes: `${window.screen.width}x${window.screen.height}`,
      }));
    };

    detectSystem();
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return info;
}
