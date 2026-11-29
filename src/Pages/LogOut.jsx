import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";
import { toast } from "react-toastify";

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(logout());

    toast.success("با موفقیت از حساب کاربری خارج شدید");

    const timer = setTimeout(() => {
      navigate("/login", { replace: true });
    }, 1000);

    return () => clearTimeout(timer);
  }, [dispatch, navigate]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="border border-gray-200 px-6 py-10 sm:px-10">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-7 w-7 text-gray-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18 12H9m0 0 3-3m-3 3 3 3"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-medium text-gray-800">Signing out...</h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            شما با موفقیت از حساب کاربری خارج شدید.
          </p>

          <div className="mt-7 h-1 w-full overflow-hidden bg-gray-100">
            <div className="h-full w-full animate-pulse bg-gray-800" />
          </div>

          <p className="mt-4 text-xs text-gray-400">
            در حال انتقال به صفحه ورود...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Logout;
