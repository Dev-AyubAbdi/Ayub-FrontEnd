import React from "react";
import MyLogo from "../assets/MyLogo.jpg";
import { IoCheckmarkOutline } from "react-icons/io5";

export const HeaderSection = () => {
  return (
    <div className="w-full  md:w-7xl mx-auto">
      <div className=" flex flex-col  justify-center items-center pt-10 space-y-5">
        {/* header personal info image and name */}
        <div className="reletive">
          <img
            className="w-30 h-30 rounded-full border-5 border-gray-500  hover:border-purple-600 "
            src={MyLogo}
            alt=""
          />
          <span className="absolute md:top-34 right-230 border-white  bg-purple-600 rounded-full p-1 ">
            <IoCheckmarkOutline className="text-white font-bold  " />
          </span>
        </div>

        {/* my info name and details */}
        <div>
          <h2>Ayub Abdi </h2>
        </div>

        {/* details of personal info */}

        <div>
          <p>
            Frontend Developer crafting clean, responsive interfaces. <br />{" "}
            Passionate about code, design, and user experience. <br /> Building
            the web, one pixel at a time.
          </p>
        </div>
      </div>
    </div>
  );
};
