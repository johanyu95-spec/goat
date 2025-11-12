import React from "react";

const FloorFiles = ({ scrollProgress }) => (
  <div
    className="absolute bottom-0 left-0 w-full h-3/4 z-[300]"
    style={{
      transform: `scale(${1 + scrollProgress * 2}) translateY(${
        scrollProgress * 200
      }px)`,
      opacity: Math.max(1 - scrollProgress * 2, 0),
    }}
  >
    <img
      src="/images/floor-files.png"
      alt="바닥 파일 더미"
      className="w-full h-full object-cover select-none"
      onError={(e) => {
        e.target.style.display = "none";
        console.warn("이미지를 불러올 수 없습니다:", e.target.src);
      }}
    />
  </div>
);

export default FloorFiles;
