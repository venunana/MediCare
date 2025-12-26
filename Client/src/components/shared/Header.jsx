import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import DrawerSection from "../home/DrawerSection";
import useAuth from "../../hooks/useAth";

const Header = () => {
  const [isDisplay, setIsDisplay] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      <div className="flex flex-row gap-1 md:gap-2 w-full h-[120px] justify-between items-center bg-white">
        <div className="flex flex-row gap-8 justify-center items-center md:basis-1/4 ml-5 md:m-auto">
          <div className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] rounded-full bg-[#D9D9D9]"></div>
          <h2 className="text-[18px]">
            Surgery Department
            <br />
            Peradeniya General Hospital
          </h2>
        </div>

        <div className="hidden md:flex flex-row gap-20 basis-2/4 justify-center">
          <Link to="/">Home</Link>
          <Link to="/patients">Patients Data</Link>
          <Link to="/register">Register</Link>
          <Link to="/about-us">About us</Link>

          {/* Admin Link */}
          <Link to="/admin/users">Admin</Link>
          {user ? (
            <button
              className="w-10 h-10 rounded-full bg-rose-500 text-2xl text-black flex justify-center items-center cursor-pointer"
              onClick={() => logout()}
            >
              {(user.username || user.email || "U").charAt(0).toUpperCase()}
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center justify-center w-30 h-10 rounded-2xl bg-blue-500 text-white"
            >
              Login
            </Link>
          )}
        </div>

        <div className="md:hidden mr-5">
          <CiMenuFries
            onClick={() => setIsDisplay(true)}
            className="size-10"
          />
        </div>
      </div>

      {isDisplay && <DrawerSection setIsDisplay={setIsDisplay} />}
    </>
  );
};

export default Header;
