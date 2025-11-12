import React from "react";

const BackgroundWall = ({ scrollProgress }) => (
  <div
    className="absolute inset-0 w-full h-full bg-cover bg-center bg-black-600 z-[1]"
    style={{
      backgroundImage: `url('/images/background.png')`,
      transform: `scale(${1 + scrollProgress * 1.2})`,
    }}
  />
);

export default BackgroundWall;
