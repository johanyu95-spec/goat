import React, { useState, useEffect, useRef } from "react";
import PsychTestScreen from "../../intro/components/PsychTestScreen";
import BackgroundWall from "./BackgroundWall";
import MemoBox from "./MemoBox";
import Desk from "./Desk";
import FloorFiles from "./FloorFiles";
import TunnelEffect from "./TunnelEffect";
import ProgressOverlay from "../../intro/components/ProgressOverlay";
import BootingOverlay from "./BootingOverlay";
import ScrollGuide from "./ScrollGuide";

const OfficeDesk = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentScreen, setCurrentScreen] = useState("main");
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollProgress = Math.min(scrollY / 1000, 1);

  useEffect(() => {
    if (scrollProgress >= 1) {
      const timer = setTimeout(() => {
        setCurrentScreen("test");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [scrollProgress]);

  const handleBackToMain = () => {
    setCurrentScreen("main");
    window.scrollTo(0, 0);
  };

  if (currentScreen === "test") {
    return <PsychTestScreen onBack={handleBackToMain} />;
  }

  return (
    <div ref={containerRef} className="min-h-[100vh] w-full bg-black-500">
      <div className="sticky top-0 h-screen w-full overflow-hidden relative">
        <MemoBox scrollProgress={scrollProgress} />
        <BackgroundWall scrollProgress={scrollProgress} />
        <Desk scrollProgress={scrollProgress} />
        <FloorFiles scrollProgress={scrollProgress} />

        {scrollProgress > 0.15 && (
          <TunnelEffect scrollProgress={scrollProgress} />
        )}
        {scrollProgress > 0.1 && scrollProgress < 0.9 && (
          <ProgressOverlay scrollProgress={scrollProgress} />
        )}
        {scrollProgress > 0.9 && (
          <BootingOverlay scrollProgress={scrollProgress} />
        )}
        {scrollProgress === 0 && <ScrollGuide />}
      </div>

      {/* 스크롤 공간 */}
      <div className="h-[400vh] bg-gradient-to-b from-gray-800 via-gray-900 to-black">
        <div className="container mx-auto px-4 py-20 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">CRT 터미널 연결 중...</h2>
            <div className="w-full max-w-md mx-auto bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-yellow-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
            <p className="mt-4 text-gray-300 font-mono">
              CONNECTING TO PSYCHOLOGICAL ASSESSMENT SYSTEM...
            </p>
            <p className="mt-2 text-green-400 text-sm font-mono">
              LOADING 80s RETRO INTERFACE...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeDesk;
