import React, { useContext, useEffect, useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { IoLockClosedOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/global/Button";
import api from "../../components/api/api";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import { RoleDashBoard } from "../../components/auth/RoleProtectedRoute";

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const location = useLocation();
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const loginUser = await api.post("/api/auth/login", form);
      toast.success("Login success");
      const { user, token } = loginUser.data.data;
      login(user, token);
      navigate(RoleDashBoard[user.role], { replace: true });
    } catch (err) {
      toast.error(err?.response?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (toast.isActive("logout-success")) return;
    if (location.state?.ProtectedLogin) {
      toast.info("Please login to access this page.", {
        toastId: "Required login",
      });
    }
  }, [location.state?.ProtectedLogin]);
  return (
    <>
      <div className="flex flex-col justify-center items-center ">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="text-gray-600 text-sm">Log in to your account</p>
      </div>
      <div className="border border-gray-400 rounded-lg p-2.5 cursor-pointer w-full">
        <p className="flex items-center justify-center text-md text-gray-700 gap-2 ">
          <FcGoogle size={25} />
          Continue with Google
        </p>
      </div>
      <div className="flex items-center justify-center gap-4 w-full">
        <div className="w-[45%] border text-gray-400"></div>
        <p className="text-[13px] text-gray-600">or</p>
        <div className="w-[45%] border text-gray-400"></div>
      </div>
      <form className="flex flex-col gap-2 w-full" onSubmit={handleSubmit}>
        <label htmlFor="Email" className="text-[12px] font-bold">
          {" "}
          Email address
        </label>
        <div className="border border-purple-600 flex gap-2 p-2 rounded-md items-center">
          <p className="flex items-center ">
            <MdOutlineMail color="gray" />
          </p>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            value={form.email}
            id="email"
            placeholder="john@example.com"
            className="text-sm outline-none w-full"
          />
        </div>
        <label htmlFor="Email" className="text-[12px] font-bold">
          {" "}
          Password
        </label>
        <div className="border border-purple-600 flex gap-2 p-2 rounded-md items-center relative mb-3">
          <p className="flex items-center ">
            <IoLockClosedOutline color="gray" />
          </p>
          <input
            onChange={handleChange}
            type={showPass ? "text" : "password"}
            name="password"
            value={form.password}
            id="password"
            placeholder="●●●●●●●●"
            className="text-sm outline-none w-full "
          />
          <span
            className="absolute right-4 text-gray-400 cursor-pointer"
            onClick={() => {
              setShowPass((prev) => !prev);
            }}
          >
            {showPass ? (
              <FaRegEyeSlash color="gray" />
            ) : (
              <FaRegEye color="gray" />
            )}
          </span>
        </div>

        <Button text={"Login"} type="submit" isLoading={isLoading} />
      </form>
      <div className="text-center">
        <p className=" text-gray-500">
          New here?{" "}
          <Link
            to={"/register"}
            className="text-purple-800 hover:underline font-bold cursor-pointer"
          >
            Create an account
          </Link>
        </p>
      </div>
    </>
  );
};

export default LoginPage;
