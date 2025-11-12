import React, { useState } from "react";

const ClickableItem = ({
  src,
  alt,
  onClick,
  className = "",
  style = {},
  zIndex = 1,
  hoverScale = 1.02,
  clickScale = 0.95,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleTouchStart = (e) => {
    e.preventDefault();
    setIsPressed(true);
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    setIsPressed(false);
  };

  const handleClick = (e) => {
    e.preventDefault();
    onClick && onClick();
  };

  return (
    <div
      className={`
        absolute cursor-pointer transition-transform duration-150 ease-out
        select-none touch-manipulation
        ${isPressed ? "scale-95" : "scale-100"}
        ${className}
      `}
      style={{
        zIndex: zIndex,
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain select-none pointer-events-none drop-shadow-md"
        draggable={false}
        style={{ userSelect: "none" }}
      />
    </div>
  );
};

export default ClickableItem;
