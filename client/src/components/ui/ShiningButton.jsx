import React from "react";
import "./ShiningButton.css";

const ShiningButton = ({
  children = "Button",
  className = "",
  type = "button",
  ...props
}) => {
  return (
    <button type={type} className={`btn-17 ${className}`} {...props}>
      <span className="text-container">
        <span className="text">{children}</span>
      </span>
    </button>
  );
};

export default ShiningButton;
