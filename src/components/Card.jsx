import React from "react";
import { FaDownload } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const Card = ({ data }) => {
  //console.log(data);
  return (
    <Link to={`/appdetails/${data.id}`}>
      <div className="text-left bg-white p-2 rounded shadow hover:scale-105">
        <img
          className="bg-white h-55 rounded-2xl pb-3"
          src={data.image}
          alt=""
        />
        <h1>{data.title}</h1>
        <div className="flex justify-between items-center py-2">
          <div className="flex items-center justify-center gap-1 text-green-500">
            <FaDownload />
            {data.downloads}M
          </div>
          <div className="flex items-center justify-center gap-1 text-orange-500">
            <FaStar />
            {data.ratingAvg}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
