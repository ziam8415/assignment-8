import React from "react";
import useData from "../Hooks/useData";
import Card from "./Card";
import { Link } from "react-router";
import SkeletonLoader from "../components/skeletonLoader";

const TrendingApps = () => {
  const { data } = useData();
  const featuredData = data.slice(0, 8);
  const { loading } = useData();
  //console.log(loading);

  //console.log(data);
  return (
    <div className="text-center py-9">
      <h1 className="text-2xl font-bold">Trending Apps</h1>
      <p className="text-gray-600">
        Explore All Trending Apps on the Market developed by us
      </p>
      {loading ? (
        <SkeletonLoader />
      ) : (
        <div className="w-11/12 mx-auto grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-5 py-5">
          {featuredData.map((data) => (
            <Card key={data.id} data={data}></Card>
          ))}
        </div>
      )}

      <Link to="/apps">
        <button className="px-4 py-2 text-2xl rounded text-white font-bold bg-gradient-to-r from-indigo-500 to-purple-600">
          Show All
        </button>
      </Link>
    </div>
  );
};

export default TrendingApps;
