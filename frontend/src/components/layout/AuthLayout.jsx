import React from "react";
import { Outlet } from "react-router-dom";
import AuthSideBar from "../../pages/auth/AuthSideBar";

const AuthLayout = () => {
  return (
    <div className="grid min-h-screen grid-cols-1 gap-0 lg:grid-cols-2 lg:gap-10">
      <AuthSideBar />
      <div className="flex flex-col justify-center items-center px-4 py-8 lg:px-0 lg:py-0">
        <div className="rounded-2xl flex flex-col w-full max-w-[600px] gap-4 border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
