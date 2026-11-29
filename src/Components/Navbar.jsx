// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { assets } from "../assets/assets";
// import { useContext, useState } from "react";
// import { ShopContext } from "../Context/ShopContext";
// import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../store/authSlice";
// import { toast } from "react-toastify";
// const Navbar = () => {
//   const [visible, setVisible] = useState(false);
//   const { setShowSearch, getCartCount } = useContext(ShopContext);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isAuthenticated, user } = useSelector((state) => state.auth);

//   return (
//     <div className="flex items-center justify-between py-5 font-medium">
//       <Link to={"/"}>
//         <img src={assets.logo} className="w-30" alt="logo" title="logo" />
//       </Link>
//       <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
//         <NavLink to={"/"} className="flex flex-col items-center gap-1">
//           <p>HOME</p>
//           <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
//         </NavLink>
//         <NavLink
//           to={"/collection"}
//           className="flex flex-col items-center gap-1"
//         >
//           <p>COLLECTION</p>
//           <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
//         </NavLink>
//         <NavLink to={"/about"} className="flex flex-col items-center gap-1">
//           <p>ABOUT</p>
//           <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
//         </NavLink>
//         <NavLink to={"/contact"} className="flex flex-col items-center gap-1">
//           <p>CONTACT</p>
//           <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
//         </NavLink>
//       </ul>
//       <div className="flex items-center gap-6">
//         <img
//           src={assets.search_icon}
//           className="w-5 cursor-pointer"
//           alt="searchIcon"
//           title="searchIcon"
//           onClick={() => setShowSearch(true)}
//         />
//         <div className="group relative">
//           <Link to={"/login"}>
//             <img
//               src={assets.profile_icon}
//               className="w-5 cursor-pointer"
//               alt="profile"
//               title="profile"
//             />
//           </Link>
//         </div>
//         <Link to={"/cart"} className="relative">
//           <img
//             src={assets.cart_icon}
//             className="w-5 min-w-5"
//             alt="cartIcon"
//             title="cartIcon"
//           />
//           <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
//             {getCartCount()}
//           </p>
//         </Link>
//         <img
//           onClick={() => setVisible(true)}
//           src={assets.menu_icon}
//           className="w-5 cursor-pointer sm:hidden"
//           alt="menuIcon"
//           title="menuIcon"
//         />
//         {isAuthenticated ? (
//           <button
//             onClick={() => {
//               dispatch(logout());
//               toast.success("با موفقیت خارج شدید");
//               navigate("/");
//             }}
//             className="text-sm cursor-pointer border px-3 py-2"
//           >
//             Logout
//           </button>
//         ) : (
//           <button
//             onClick={() => navigate("/login")}
//             className="text-sm cursor-pointer border px-3 py-2"
//           >
//             Login
//           </button>
//         )}
//       </div>
//       {/* sidebar Menu for small screen */}
//       <div
//         className={`absolute top-0 right-0 bottom-0  overflow-hidden  bg-white transition-all ${visible ? "w-full" : "w-0"}`}
//       >
//         <div className="flex flex-col text-gray-500">
//           <div
//             className="flex items-center gap-4 p-3 cursor-pointer"
//             onClick={() => setVisible(false)}
//           >
//             <img
//               src={assets.dropdown_icon}
//               className="h-4 rotate-180"
//               alt="dropdownIcon"
//               title="dropdownIcon"
//             />
//             <p>Back</p>
//           </div>
//           <NavLink
//             className="py-2 pl-6 border-b-1 border-gray-500"
//             to={"/"}
//             onClick={() => setVisible(false)}
//           >
//             Home
//           </NavLink>
//           <NavLink
//             className="py-2 pl-6 border-b-1 border-b-gray-500 border-gray-500"
//             to={"/collection"}
//             onClick={() => setVisible(false)}
//           >
//             COLLECTION
//           </NavLink>
//           <NavLink
//             className="py-2 pl-6 border-b-1 border-b-gray-500 border-gray-500"
//             to={"/about"}
//             onClick={() => setVisible(false)}
//           >
//             ABOUT
//           </NavLink>
//           <NavLink
//             className="py-2 pl-6 border-b-1 border-b-gray-500 border-gray-500"
//             to={"/contact"}
//             onClick={() => setVisible(false)}
//           >
//             CONTACT
//           </NavLink>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import { Link, NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const { setShowSearch, getCartCount } = useContext(ShopContext);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} className="w-30" alt="logo" title="logo" />
      </Link>

      {/* Desktop Navigation */}
      <ul className="hidden sm:flex items-center gap-2 text-sm">
        {/* HOME */}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `px-4 py-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-gray-800 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          HOME
        </NavLink>

        {/* COLLECTION */}
        <NavLink
          to="/collection"
          className={({ isActive }) =>
            `px-4 py-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-gray-800 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          COLLECTION
        </NavLink>

        {/* ABOUT */}
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `px-4 py-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-gray-800 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          ABOUT
        </NavLink>

        {/* CONTACT */}
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `px-4 py-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-gray-800 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          CONTACT
        </NavLink>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <img
          src={assets.search_icon}
          className="w-5 cursor-pointer"
          alt="searchIcon"
          title="searchIcon"
          onClick={() => setShowSearch(true)}
        />

        {/* Profile */}
        <div className="group relative">
          <Link to="/login">
            <img
              src={assets.profile_icon}
              className="w-5 cursor-pointer"
              alt="profile"
              title="profile"
            />
          </Link>
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative">
          <img
            src={assets.cart_icon}
            className="w-5 min-w-5"
            alt="cartIcon"
            title="cartIcon"
          />

          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden"
          alt="menuIcon"
          title="menuIcon"
        />

        {/* Login / Logout */}
        {isAuthenticated ? (
          <button
            onClick={() => {
              dispatch(logout());
              toast.success("با موفقیت خارج شدید");
              navigate("/");
            }}
            className="text-sm cursor-pointer border px-3 py-2"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="text-sm cursor-pointer border px-3 py-2"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-500">
          {/* Back */}
          <div
            className="flex items-center gap-4 p-3 cursor-pointer"
            onClick={() => setVisible(false)}
          >
            <img
              src={assets.dropdown_icon}
              className="h-4 rotate-180"
              alt="dropdownIcon"
              title="dropdownIcon"
            />

            <p>Back</p>
          </div>

          {/* Home */}
          <NavLink
            className="py-2 pl-6 border-b border-gray-500"
            to="/"
            onClick={() => setVisible(false)}
          >
            Home
          </NavLink>

          {/* Collection */}
          <NavLink
            className="py-2 pl-6 border-b border-gray-500"
            to="/collection"
            onClick={() => setVisible(false)}
          >
            COLLECTION
          </NavLink>

          {/* About */}
          <NavLink
            className="py-2 pl-6 border-b border-gray-500"
            to="/about"
            onClick={() => setVisible(false)}
          >
            ABOUT
          </NavLink>

          {/* Contact */}
          <NavLink
            className="py-2 pl-6 border-b border-gray-500"
            to="/contact"
            onClick={() => setVisible(false)}
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
