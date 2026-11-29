import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
// import "./Slider.css";

export default function Slider() {
  const [current, setCurrent] = useState(0);

  const images = [assets.slider1, assets.slider2, assets.slider3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => {
        if (prev === images.length - 1) {
          return 0;
        }

        return prev + 1;
      });
    }, 4000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="slider">
      {images.map((image, index) => (
        <div
          key={index}
          className={index === current ? "slide active" : "slide"}
        >
          <img src={image} alt="" />
        </div>
      ))}
    </div>
  );
}
