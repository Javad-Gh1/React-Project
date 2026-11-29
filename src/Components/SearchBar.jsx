import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  const location = useLocation();
  const visible = location.pathname.includes("collection") && showSearch;

  return showSearch && visible ? (
    <div
      className={`
        overflow-hidden bg-white/95 backdrop-blur-md
        transition-all duration-500 ease-in-out 
        ${showSearch ? "max-h-32 opacity-100" : "max-h-0 opacity-0"}
      `}
    >
      <div className="flex items-center justify-center gap-3 px-4 py-5">
        {/* Search Box */}
        <div
          className={`
            flex items-center
            w-full max-w-2xl
            bg-gray-50
            border border-gray-200
            rounded-full
            px-5 py-3
            shadow-sm
            transition-all duration-500
            focus-within:border-black
            focus-within:shadow-md
            w-3/4 sm:w-1/2
            ${showSearch ? "scale-100 translate-y-0" : "scale-95 -translate-y-3"}
          `}
        >
          <input
            type="text"
            placeholder="Search products..."
            className="
              flex-1
              bg-transparent
              outline-none
              text-sm
              text-gray-700
              placeholder:text-gray-400
            "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <img
            src={assets.search_icon}
            alt="search"
            className="w-5 h-5 opacity-60"
          />
        </div>

        {/* Close Button */}
        <button
          onClick={() => setShowSearch(false)}
          className="
            flex items-center justify-center
            w-9 h-9
            rounded-full
            bg-gray-100
            hover:bg-gray-200
            transition-all duration-300
            hover:rotate-90
            cursor-pointer
          "
        >
          <img src={assets.cross_icon} alt="close" className="w-3" />
        </button>
      </div>
    </div>
  ) : null;
};

export default SearchBar;
