import React from "react";
import { Link } from "react-router";

const Bannar = () => {
  return (
    <div>
      <div className="text-center pt-10 md:w-8/12 mx-auto">
        <h1 className="text-5xl font-bold text-[#001931]">
          We Build <br />
          <span className="text-purple-600">Productive</span> Apps
        </h1>
        <p className="py-7 text-gray-600">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center gap-3 pb-9">
          <Link to="https://play.google.com/store/games?hl=en">
            <button className=" flex items-center gap-2 py-1 px-4 border border-gray-500 bg-white">
              <img className="w-10" src={`google.png`} alt="" />{" "}
              <span>Google Play</span>
            </button>
          </Link>
          <Link to="https://www.apple.com/app-store/">
            <button className=" flex items-center gap-2 py-1 px-4 border border-gray-500 bg-white">
              <img className="w-10" src={`app.png`} alt="" />{" "}
              <span>App Store</span>
            </button>
          </Link>
        </div>
      </div>

      <div className="flex justify-center">
        <img src={`hero.png`} alt="" />
      </div>
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-center text-white">
        <h1 className="text-2xl font-bold">
          Trusted by Millions, Built for You
        </h1>
        <div className="flex justify-center gap-8 py-3">
          <div className="">
            <p className="text-xs">Total Downloads</p>
            <h2 className="text-4xl font-bold">29.6M</h2>
            <p className="text-xs">21% more than last month</p>
          </div>

          <div className="">
            <p className="text-xs">Total Reviews</p>
            <h2 className="text-4xl font-bold">906k</h2>
            <p className="text-xs">46% more than last month</p>
          </div>

          <div className="">
            <p className="text-xs">Active Apps</p>
            <h2 className="text-4xl font-bold">132+</h2>
            <p className="text-xs">31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bannar;
