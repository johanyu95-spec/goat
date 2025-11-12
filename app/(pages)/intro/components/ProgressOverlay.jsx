import React from "react";

const ProgressOverlay = ({ scrollProgress }) => (
  <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm border border-white/20 flex items-center space-x-2 z-[25]">
    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
  </div>
);

export default ProgressOverlay;
