import React from "react";

const PreArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "#B92D50",
        borderRadius: "50%",
        zIndex: 10,
      }}
      onClick={onClick}
    >
      <FaAngleLeft style={{ color: "white" }} />
    </div>
  );
};

export default PreArrow;
