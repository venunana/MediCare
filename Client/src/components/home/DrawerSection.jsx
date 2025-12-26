import React from "react";

const DrawerSection = ({ setIsDisplay }) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/50 transition-opacity duration-500 ease-in-out"
        onClick={() => {
          setIsDisplay(false);
        }}
      ></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-gray-800 shadow-xl transform transition-transform duration-500 ease-in-out translate-x-0">
        {/* Close Button */}
        <div className="absolute top-4 left-4">
          <button
            onClick={() => {
              setIsDisplay(false);
            }}
            className="text-gray-400 hover:text-white focus:outline-none"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="w-6 h-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-6 mt-10 text-white">
          <h2 className="text-lg font-semibold">Navigations</h2>
          <div className="flex flex-col gap-10 mt-4">
            <h4>Home</h4>
            <h4>
              Patients
              <br />
              Data
            </h4>
            <h4>Register</h4>
            <h4>About us</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawerSection;
