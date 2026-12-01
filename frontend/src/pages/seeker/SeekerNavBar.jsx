import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FaChevronDown } from "react-icons/fa6";
import { FiBell, FiLogOut, FiUser } from "react-icons/fi";
import Button from "../../components/global/Button";
import { IoGrid } from "react-icons/io5";
import { HiViewGrid } from "react-icons/hi";
import { BsFillGridFill } from "react-icons/bs";
import { toast } from "react-toastify";
import api from "../../components/api/api";

const LoginBtns = () => {
  return (
    <>
      <Link to={"/login"}>
        <button className="px-6 py-2 cursor-pointer border h-10  border-gray-300 rounded-3xl">
          Log in
        </button>
      </Link>
      <Link to={"/register"}>
        <button className=" px-6 py-2 cursor-pointer border h-10 border-primary text-white shadow-lg bg-primary rounded-3xl">
          Sign up
        </button>
      </Link>
    </>
  );
};
const SeekerProfile = ({ user, logout, hasUnread }) => {
  const redirectDashboard = {
    SEEKER: "/seeker",
    COMPANY: "/employer",
    ADMIN: "/admin",
  };
  const redirectProfile = {
    SEEKER: "/seeker/profile",
    COMPANY: "/employer/profile",
    ADMIN: "/admin/",
  };
  const [open, setOpen] = useState(false);
 

  return (
    <>
      {user?.role == "SEEKER" && (
        <Link to={"/seeker/notification"}>
          <div className="text-gray-500 border h-10 w-10 flex justify-center items-center text-xl p-2 border-gray-300  rounded-full">
            <span className="relative ">
              <FiBell />
              {
                hasUnread &&
              <span className="absolute bg-red-500 h-1.75 w-1.75 top-0 right-[6%] rounded-4xl"></span>
              }
            </span>
          </div>
        </Link>
      )}
      <Link to={redirectDashboard[user.role]}>
        <Button
          text={
            <>
              <BsFillGridFill size={16} />
              <span className="ml-2">Dashboard</span>
            </>
          }
          type="button"
          btnType="primary"
          classname={"shadow-lg! font-semibold"}
        />
      </Link>
      {/* Drop down profile button */}
      <div className="relative" onBlur={open}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2  pr-1.5 pl-1 py-1 border border-gray-300  rounded-4xl cursor-pointer">
            <div className="p-2 w-10 h-full text-white font-bold bg-linear-to-r  from-fuchsia-600 to-purple-600 rounded-full flex justify-center items-center tracking-wider uppercase">
              {user.email[0]}
            </div>
            <div className="w-7 flex items-center text-center justify-center gap-4">
              <span>
                <FaChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
              </span>
            </div>
          </div>
        </button>

        <div
          className={`absolute right-0 z-10 mt-2 w-64 rounded-lg border border-gray-200 bg-white p-2 shadow-lg transition-all duration-300 ease-out ${
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <div className="border-b border-gray-200 px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-gray-900">
              {user.email}
            </p>
            <p className="mt-0.5 text-xs font-medium capitalize text-gray-400">
              {user.role.toLowerCase()}
            </p>
          </div>

          <ul className="mt-2 space-y-1 text-sm font-medium text-gray-700">
            <li>
              <Link to={redirectProfile[user.role]}>
                <button
                  onClick={() => setOpen((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 hover:bg-gray-100 hover:text-indigo-600"
                >
                  <FiUser size={18} className="shrink-0" />
                  <span className="flex-1 text-left">My profile</span>
                </button>
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  logout();
                  toast.success("Logged out successfully.", {
                    toastId: "logout-success",
                  });
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-rose-600 hover:bg-gray-100 hover:text-rose-700"
              >
                <FiLogOut size={18} className="shrink-0" />
                <span className="flex-1 text-left">Log out</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
const SeekerNavBar = ({ navLinks = [],hasUnread }) => {
  const { user, logout } = useContext(AuthContext);

  if (navLinks.length === 0) {
    return (
      <div className="text-xl text-red-400 text-center p-2">
        Error on NavBar. Be sure to set navLinks props.
      </div>
    );
  }

  return (
    <nav className="seekerNav flex justify-between items-center h-19">
      <div className="flex  items-center">
        <Link to="">
          <h1 className="text-2xl  font-bold">
            <span>Job </span>
            <span className="bg-linear-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Portal.
            </span>
          </h1>
        </Link>
        <ul className="flex items-center gap-5 ml-15 text-lg">
          {navLinks.map((e) => {
            return (
              <li key={e.title}>
                <NavLink
                  to={e.location}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-4xl transition-colors duration-200 ${
                      isActive
                        ? "text-blue-700 bg-blue-200/50"
                        : "text-gray-400"
                    }`
                  }
                >
                  {e.title}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
      {/* login buttons or profile */}
      <div className="flex items-center gap-3 h-10">
        {user ? <SeekerProfile hasUnread={hasUnread} user={user} logout={logout} /> : <LoginBtns />}
      </div>
    </nav>
  );
};

export default SeekerNavBar;
