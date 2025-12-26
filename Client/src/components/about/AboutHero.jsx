import React from "react";

const AboutHero = () => {
  return (
    <>
      <div className="relative flex flex-col justify-end items-center">
        <img src="/bg.jpg" alt="background-image" className="w-full h-full" />
        <div className="absolute flex flex-row gap-2 md:gap-5 mb-2">
          <div className="w-[20px] h-[20px] rounded-full bg-[#D9D9D9]"></div>
          <div className="w-[20px] h-[20px] rounded-full bg-[#D9D9D9]"></div>
          <div className="w-[20px] h-[20px] rounded-full bg-[#D9D9D9]"></div>
        </div>
      </div>
      <div className="flex justify-center items-center m-15">
        <div className="text-center">
          <h3 className="uppercase text-lg md:text-[40px] leading-tight tracking-wide">
            A well-structured paragraph typically includes
            <br />
            a topic sentence, supporting details, and a
            <br />
            concluding sentence. The topic sentence
            <br />
            introduces the main idea of the paragraph, while
            <br />
            the supporting details provide evidence,
            <br />
            examples, or explanations related to that
            <br />
            idea. Finally, the concluding sentence
            <br />
            summarizes the main point or offers a final
            <br />
            thought on the topic.
          </h3>
        </div>
      </div>
    </>
  );
};

export default AboutHero;
