import React from "react";

const steps = [
  {
    title: "Create your profile",
    text: "Sign up as a job seeker, add your skills and upload your resume.",
  },
  {
    title: "Verify your email",
    text: "Confirm your account with a 6 digit code sent to your inbox.",
  },
  {
    title: "Apply in one click",
    text: "Send your application and track its status in real time.",
  },
];

const AuthSideBar = () => {
  return (
    <div className="flex flex-col justify-between gap-6 bg-indigo-700 px-6 py-6 sm:px-8 lg:pl-16 lg:pr-10 lg:pt-8 lg:pb-6">
      {/* top: brand + headline */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <div className="font-bold flex items-center justify-center rounded-lg text-xl w-8 h-8 text-center bg-amber-50">
            <span>L</span>
          </div>
          <h1 className="text-xl font-bold text-white">Job portal</h1>
        </div>

        <h1 className="text-2xl sm:text-3xl leading-snug text-white font-extrabold">
          Your next opportunity starts here.
        </h1>
      </div>

      {/* middle: how it works */}
      <div className="flex max-w-[30rem] flex-col gap-5">
        <h2 className="text-lg font-bold text-white">How it works</h2>

        <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-indigo-300/80">
          {steps.map((step) => (
            <li key={step.title} className="pl-1">
              <p className="text-base font-semibold text-white">{step.title}</p>
              <p className="hidden text-base leading-6 text-indigo-200 sm:block">
                {step.text}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden pb-6 lg:block">
        <p className="text-white text-md">
          &copy; {new Date().getFullYear()} Job Portal
        </p>
      </div>
    </div>
  );
};

export default AuthSideBar;
