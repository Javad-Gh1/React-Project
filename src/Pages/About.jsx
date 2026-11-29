import { assets } from "../assets/assets";
import NewsletterBox from "../Components/NewsletterBox";
import Title from "../Components/Title";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          src={assets.about_img}
          className="w-full md:max-w-[450px]"
          alt="aboutImg"
          title="aboutImg"
        />
        <div className="flex flex-col justify-center gap-6 md:w2/4">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, est
            debitis fugiat dolorem quam, nihil facere rem dolorum dignissimos
            magni cupiditate? Unde et saepe aliquam amet distinctio a maxime!
            Accusantium.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla
            reprehenderit reiciendis est culpa iure rerum at deserunt doloremque
            optio placeat!
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit,
            libero corrupti. Inventore atque consequuntur neque porro ipsam
            praesentium repellendus libero!
          </p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 sm:py-20 flex flex-col gap-5 border-gray-400">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam sequi
            consequuntur ut qui maiores, voluptatem beatae minima dolorem fuga
            porro nihil a doloremque dolores expedita?
          </p>
        </div>
        <div className="border px-10 md:px-16 sm:py-20 flex flex-col gap-5 border-gray-400">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
            porro, inventore dolores repellat expedita suscipit.
          </p>
        </div>
        <div className="border px-10 md:px-16 sm:py-20 flex flex-col gap-5 border-gray-400">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
            porro, inventore dolores repellat expedita suscipit.
          </p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  );
};

export default About;
