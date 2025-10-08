// CardSkeleton.js
import React from "react";
import "./CardSkeleton.css";

const CardSkeleton = ({ count = 6 }) => {
  return (
    <div className="card-skeleton">
      {Array.from({ length: count }).map((_, i) => (
        <div>
          <div className="skeleton-image"></div>
          <div className="skeleton-line-1"></div>
          <div className="skeleton-line-2"></div>
        </div>
      ))}
    </div>
  );
};

export default CardSkeleton;
