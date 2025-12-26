import React from "react";

const Footer = () => {
  return (
    <>
      <div className="flex flex-row w-full h-[300px] md:h-[330px] bg-[#EAEAEA] mt-10">
        <div className="flex flex-row justify-center gap-5 md:gap-15 basis-2/5 py-25">
          <div className="w-[50px] h-[35px] md:w-[80px] md:h-[80px] rounded-full bg-[#D9D9D9] mr-2">
            {/*circle*/}
          </div>
          <div>
            <div>
              <h2 className="text-[13px] md:text-[20px]">Surgery Department</h2>
              <h2 className="text-[13px] md:text-[20px]">
                Peradeniya General Hospital
              </h2>
              <h4 className="text-[12px]">Peradeniya</h4>
              <h4 className="text-[12px]">Sri Lanka</h4>
            </div>
            <div className="flex flex-row gap-5 pt-5">
              <div className="w-[20px] h-[20px] md:w-[50px] md:h-[50px] rounded-full bg-[#D9D9D9]"></div>
              <div className="w-[20px] h-[20px] md:w-[50px] md:h-[50px] rounded-full bg-[#D9D9D9]"></div>
              <div className="w-[20px] h-[20px] md:w-[50px] md:h-[50px] rounded-full bg-[#D9D9D9]"></div>
            </div>
          </div>
        </div>
        <div className="basis-3/5 flex flex-row gap-3 md:gap-20 justify-center items-center">
          <div className="w-[2px] h-[110px] bg-black"></div>
          <div>
            <div className="flex flex-row gap-2">
              <div>
                <h4 className="text-[13px] md:text-[20px]">Phone : </h4>
              </div>
              <div>
                <h4 className="text-[13px] md:text-[20px]">
                  +94 (0) 81 2384848
                </h4>
                <h4 className="text-[13px] md:text-[20px]">
                  +94 (0) 81 2392070
                </h4>
                <h4 className="text-[13px] md:text-[20px]">
                  +94 (0) 81 2392900
                </h4>
              </div>
            </div>
            <div className="text-[13px] md:text-[20px] mt-2">
              <h4>Extention Line - 2900</h4>
              <h4>perahospital@gmail.com</h4>
              <h4>www.PeraSurgery.lk</h4>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center bg-[#D9D9D9] text-[7px] md:text-[15px]">
        <h6>
          Copyright 2025 Health Information and Research Unit - Teaching
          Hospital - Peradeniya, All Rights Reserved
        </h6>
      </div>
    </>
  );
};

export default Footer;
