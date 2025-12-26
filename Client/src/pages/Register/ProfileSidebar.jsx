import React from "react";

const ProfileSidebar = () => {
  return (
    <div className="p-6 border rounded-xl shadow-sm bg-white">
      <div className="flex flex-col items-center">
        <div className="w-28 h-28 bg-gray-200 rounded-full mb-4"></div>

        <p className="font-semibold mb-4">User Name</p>

        <input
          className="input mb-3"
          placeholder="Old Password"
          type="password"
        />
        <input
          className="input mb-3"
          placeholder="New Password"
          type="password"
        />

        <button className="px-6 py-2 bg-blue-600 text-white rounded">
          Change Password
        </button>
      </div>
    </div>
  );
};

export default ProfileSidebar;
