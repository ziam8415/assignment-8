import React from "react";
import { FaDownload } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

const Card = ({ data }) => {
  console.log(data);
  return (
    <div className="text-left bg-white p-2 rounded shadow ">
      <img src={data.image} alt="" />
      <h1>{data.title}</h1>
      <div className="flex justify-between py-2">
        <div className="flex items-center text-green-500">
          <FaDownload />
          {data.downloads}M
        </div>
        <div className="flex items-center text-orange-500">
          <FaStar />
          {data.ratingAvg}
        </div>
      </div>
    </div>
  );
};

export default Card;
