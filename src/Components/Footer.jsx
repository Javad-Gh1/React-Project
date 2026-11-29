import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="bg-gray-200 w-full">
      <div className="flex flex-col pt-10 lg:px-20 md:px-8 px-5 sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-20 text-sm">
        <div>
          <img
            src={assets.logo}
            className="mb-5 w-32"
            alt="logo"
            title="logo"
          />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis
            voluptates excepturi sed. Iste asperiores tempora modi, debitis
            voluptatem cupiditate vitae?
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPONY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+98-915-448-6298</li>
            <li>javad.ghj2004@gmail.com </li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2026 by JaVaD - All Right Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
