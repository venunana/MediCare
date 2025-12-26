import React from "react";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { MdCall } from "react-icons/md";

const ProfileCard = () => {
  return (
    <div className="flex flex-col gap-2 w-[140px] h-[180px] md:w-[280px] md:h-[350px] bg-[#E7E7E7] rounded-2xl">
      <div className="flex justify-center pt-2 md:pt-5">
        <div className="w-[50px] h-[50px] md:w-[130px] md:h-[130px] bg-[#B5B5B5] rounded-full"></div>
      </div>
      <div className="px-2 md:px-5">
        <h2 className="text-[12px] md:text-[22px]">Dr. Upul Jayasinghe</h2>
        <h4 className="text-[8px] md:text-[16px]">
          Ph.D. (UK), M.Eng. (Thailand),
        </h4>
        <h4 className="text-[8px] md:text-[16px]">B.Sc(Moratuwa)</h4>
      </div>
      <div className="flex flex-row items-center gap-2 md:gap-3 px-2 md:px-5">
        <MdOutlineMarkEmailUnread className="w-[15px] h-[15px] md:w-[25px] md:h-[25px]" />
        <h5 className="text-[8px] md:text-[14px]">
          director.ceit@gs.pdn.ac.lk
        </h5>
      </div>
      <div className="flex flex-row items-center gap-2 md:gap-3 px-2 md:px-5">
        <MdCall className="w-[15px] h-[15px] md:w-[25px] md:h-[25px]" />
        <div>
          <h5 className="text-[8px] md:text-[14px]">+94 81 2384848</h5>
          <h5 className="text-[8px] md:text-[14px]">+94 81 2392901</h5>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
