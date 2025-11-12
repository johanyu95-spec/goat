import React from "react";

const MemoBox = ({ scrollProgress }) => (
  <div
    className="absolute left-1/5 top-1/5 h-64 w-64 z-first"
    style={{
      MemoBoxImage: `url('/images/memo.png')`,
      transform: `scale(${1 + scrollProgress * 1.2})`,
    }}
  />
);

export default MemoBox;
