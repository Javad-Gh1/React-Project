import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmitHandler = (e) => {
    e.preventDefault();

    if (username === "ali" && password === "1234") {
      const token = `token-${Date.now()}`;
      dispatch(
        login({
          username,
          token,
        }),
      );
      toast.success("شما با موفقیت وارد شده اید.");
      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    } else {
      toast.error("نام کاربری یا رمز عبور اشتباه است.");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">Login</p>
        <hr className="border-none h-[1.5] w-8 bg-gray-800" />
      </div>
      <div className="flex gap-2">
        <p>Hint: </p>
        <p>
          name = ali <br />
          password = 1234
        </p>
      </div>
      <input
        type="text"
        className={`w-full px-3 py-2 border border-gray-600 `}
        placeholder="Name"
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        className="w-full px-3 py-2 border border-gray-600"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Forgot Your Password</p>
        <p className="cursor-pointer">Login Here</p>
      </div>
      <button className="bg-black text-white font-light px-8 py-2 mt-4">
        Sign In
      </button>
    </form>
  );
};

export default Login;
