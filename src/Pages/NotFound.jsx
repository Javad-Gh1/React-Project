import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        {/* 404 */}
        <h1 className="text-[120px] sm:text-[160px] leading-none font-light tracking-tight text-gray-800">
          404
        </h1>

        {/* Small line */}
        <div className="w-12 h-[2px] bg-gray-800/80 mx-auto my-6"></div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-medium text-gray-800">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, the page you are looking for doesn't exist or may have been
          moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block mt-8 px-7 py-3 rounded-full
          bg-gray-800/80 text-white text-sm
          transition-all duration-300
          hover:bg-gray-800 hover:shadow-md"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
