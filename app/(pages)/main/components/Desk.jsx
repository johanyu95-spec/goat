import React from "react";

const Desk = ({ scrollProgress }) => (
  <div
    className="absolute left-1/2 w-[350px] h-[260px] z-[2] shadow-xxlg"
    style={{
      bottom: "10%",
      transform: `translateX(-50%) scale(${1 + scrollProgress * 1.2})`,
      transformOrigin: "center bottom",
    }}
  >
    <img
      src="/images/desk.png"
      alt="사무실 책상"
      className="w-full h-full select-none"
      style={{
        opacity: 0.8,
        transform: `scale(${1 + scrollProgress * 3}) translateY(${
          scrollProgress * 20
        }%)`,
        transformOrigin: "center 40%",
      }}
      onError={(e) => {
        e.target.style.display = "none";
        console.warn("이미지를 불러올 수 없습니다:", e.target.src);
      }}
    />
  </div>
);

export default Desk;
