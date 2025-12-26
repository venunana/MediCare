import React from "react";

const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "#A91D3A",
        borderRadius: "50%",
        zIndex: 10,
      }}
      onClick={onClick}
    >
      <FaAngleRight style={{ color: "white" }} />
    </div>
  );
};

export default NextArrow;
