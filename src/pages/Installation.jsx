import React, { useState } from "react";
import { loadDownloads } from "../utilites/localStoreg";
import InstallApp from "../components/installApp";
import AppsNotFund from "./AppsNotFund";

const Installation = () => {
  const [installApp, setInstallApp] = useState(() => loadDownloads());
  //console.log(installApp);
  const [sortOrder, setSortOrder] = useState("none");

  const sortedItem = (() => {
    if (sortOrder === "download-asc") {
      return [...installApp].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "download-desc") {
      return [...installApp].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installApp;
    }
  })();

  if (installApp.length === 0) {
    return (
      <div>
        <AppsNotFund></AppsNotFund>
      </div>
    );
  } else {
    return (
      <div className="w-11/12 mx-auto">
        <div className="text-center py-5 ">
          <h1 className="text-3xl font-bold">Your Installed Apps</h1>
          <p className="text-gray-600">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="flex justify-between">
          <h1>{sortedItem.length} Apps Found</h1>
          <label className="form-control bg-white w-4/12">
            <select
              className="select select-bordered bg-white"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option className="shadow my-1 bg-white" value="none">
                Sort by download
              </option>
              <option className="shadow my-1 bg-white" value="download-asc">
                Low-&gt;High
              </option>
              <option className="shadow my-1 bg-white" value="download-desc">
                High-&gt;Low
              </option>
            </select>
          </label>
        </div>
        <div>
          {sortedItem.map((app) => (
            <InstallApp
              key={app.id}
              setInstallApp={setInstallApp}
              app={app}
            ></InstallApp>
          ))}
        </div>
      </div>
    );
  }
};

export default Installation;
