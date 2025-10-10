import React, { useState } from "react";
import useData from "../Hooks/useData";
import Card from "../components/Card";
import SkeletonLoader from "../components/skeletonLoader";
import CardSkeleton from "../components/skeleton/CardSkwleton";
import { CiSearch } from "react-icons/ci";
import AppsNotFund from "./AppsNotFund";

const Apps = () => {
  const { data, loading } = useData();
  //console.log(loading);
  // console.log(data);
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  //console.log(term);

  const searchData = term
    ? data.filter((d) => d.title.toLocaleLowerCase().includes(term))
    : data;

  //console.log(searchData);
  if (searchData.length !== 0) {
    return (
      <div>
        <div className="text-center w-11/12 mx-auto">
          <h1 className="text-4xl font-bold pt-9">Our All Applications</h1>
          <p className="text-gray-500">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
          <div className="flex justify-between pt-9">
            <h1 className="text-2x font-bold">
              ({searchData.length}) Apps Found
            </h1>
            <div className=" ">
              <label className="input bg-white shadow">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>
                <input
                  type="search"
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search"
                />
              </label>
            </div>
          </div>
          {loading ? (
            <SkeletonLoader />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-3 py-5">
              {searchData.map((d) => (
                <Card key={d.id} data={d}></Card>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  } else {
    return (
      <div>
        {loading ? (
          <SkeletonLoader />
        ) : (
          <div>
            <AppsNotFund></AppsNotFund>
          </div>
        )}
      </div>
    );
  }
};

export default Apps;
