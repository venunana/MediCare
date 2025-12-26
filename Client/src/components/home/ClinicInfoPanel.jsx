import React from "react";

const ClinicInfoPanel = () => {
  return (
    <div className="w-full h-[30vh] md:h-[50vh] pt-20 md:pt-30">
      <div className="flex flex-row gap-80 md:gap-230 justify-center">
        <h1>{"<"}</h1>
        <h1>{">"}</h1>
      </div>
      <div className="flex justify-center gap-4 md:gap-50 text-[#4242C9F3] mt-8">
        <h2 className="font-bold text-sm md:text-[20px]">For Appointments</h2>
        <div>
          <h2 className="font-bold text-sm md:text-[20px] mb-5">
            Working Hours
          </h2>
          <ul className="text-xs">
            <li>
              <span className="text-blue-500 mr-1">•</span>
              Monday - Friday: <br className="block md:hidden" />7 AM to 6 PM
            </li>
            <li>
              <span className="text-blue-500 mr-1">•</span>Saturday - Sunday:
              <br className="block md:hidden" />
              Closed
            </li>
          </ul>
        </div>
        <h2 className="font-bold text-sm md:text-[20px]">Main Location</h2>
      </div>
    </div>
  );
};

export default ClinicInfoPanel;
