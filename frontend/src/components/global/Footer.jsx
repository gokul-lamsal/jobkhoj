import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 px-4 py-8 sm:px-6 lg:px-10 lg:py-12 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:gap-0 sm:text-left">
      <div className="flex items-center justify-center gap-2 sm:justify-start">
        <div className="font-bold flex items-center justify-center rounded-lg text-md w-6 h-6 text-center bg-amber-50">
          <span>L</span>
        </div>
        <h1 className="text-md font-bold text-white">Lunar portal</h1>
      </div>
      <div>
        <p className="text-sm text-slate-400">
          &copy;2026 Lunar Portal. All right reserved.
        </p>
      </div>
      <div>
        <ul className="flex flex-wrap justify-center gap-3 list-none text-slate-500 [&>li]:hover:text-white [&>li]:transition-all [&>li]:duration-200 text-sm sm:gap-4">
          <li className="cursor-pointer">About</li>
          <li className="cursor-pointer">Privacy</li>
          <li className="cursor-pointer">Terms</li>
          <li className="cursor-pointer">Contact</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
