import React from "react";
import useData from "../Hooks/useData";
import Card from "./Card";

const TrendingApps = () => {
  const { data } = useData();
  const featuredData = data.slice(0, 4);

  //console.log(data);
  return (
    <div className="text-center py-9">
      <h1 className="text-2xl font-bold">Trending Apps</h1>
      <p className="text-gray-600">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="w-11/12 mx-auto grid grid-cols-4 gap-3 py-5">
        {featuredData.map((data) => (
          <Card key={data.id} data={data}></Card>
        ))}
      </div>
    </div>
  );
};

export default TrendingApps;
