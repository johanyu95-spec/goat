import React from "react";

const TunnelEffect = ({ scrollProgress }) => (
  <div
    className="absolute inset-0 pointer-events-none z-[5]"
    style={{
      background: `radial-gradient(ellipse at center, 
        transparent ${Math.max(35 - scrollProgress * 30, 2)}%, 
        rgba(0,0,10,${Math.min(scrollProgress * 1.2, 0.8)}) ${Math.max(
        95 - scrollProgress * 10,
        15
      )}%)`,
    }}
  />
);

export default TunnelEffect;
