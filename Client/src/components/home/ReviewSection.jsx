import React from "react";

const ReviewSection = () => {
  return (
    <div className="relative">
      <img
        src="/review-bg.jpg"
        alt="review-bg"
        className="w-full h-[20vh] md:h-[80vh] brightness-60"
      />
      <div className="absolute inset-10 md:inset-40">
        <img
          src="/google-review.png"
          alt="google-review"
          className="w-[15vh] md:w-[50vh]"
        />
      </div>
    </div>
  );
};

export default ReviewSection;
