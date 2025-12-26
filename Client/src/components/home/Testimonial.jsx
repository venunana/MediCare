import React from "react";

const Testimonial = () => {
  return (
    <>
      <div className="relative w-full md:h-[100vh]">
        <img src="/bg.jpg" alt="background-image" className="w-full h-full" />
        <div className="flex items-center justify-start">
          <div className=" absolute inset-0 flex flex-col pl-10 w-[50%]">
            <h1 className="text-[30px] md:text-[100px] text-white">
              Welcome To
              <br />
              Surgery
              <br />
              Department
            </h1>
            <div className="flex flex-row justify-center items-center mt-8">
              <button className="bg-[#0DD8F7] text-sm md:w-[378px] md:h-[60px] rounded-4xl hover:cursor-pointer hover:bg-[#8fe5f2] ">
                Request Surgery Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center m-15">
        <div className="text-center">
          <h3 className="uppercase text-lg md:text-[40px] leading-tight tracking-wide">
            Surgery, also known as an operation, is a<br />
            medical procedure involving physical
            <br />
            alteration of body tissues, often to diagnose,
            <br />
            treat, or correct a condition. It can involve
            <br />
            incisions,
          </h3>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
