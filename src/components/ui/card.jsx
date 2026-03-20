import React from "react";
import clsx from "clsx";

// Main Card wrapper
export const Card = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "bg-white border border-gray-200 rounded-2xl shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
};

// Card Content wrapper
export const CardContent = ({ children, className }) => {
  return (
    <div className={clsx("p-6", className)}>
      {children}
    </div>
  );
};