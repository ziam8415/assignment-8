import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { removeDownloadList } from "../utilites/localStoreg";
import { toast, ToastContainer } from "react-toastify";

const InstallApp = ({ app, setInstallApp }) => {
  console.log(app);

  const handleUninstall = (id) => {
    toast("App Uninstalled");
    // remove from localstorage
    removeDownloadList(app.id);
    //remove from ui
    setInstallApp((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <div className="shadow rounded-2xl my-2 flex flex-col md:flex-row md:justify-between items-center">
      <div className="flex items-center  gap-3">
        <div className="w-20">
          <img className="rounded-xl" src={app.image} alt="" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{app.title}</h1>
          <div className="flex gap-4">
            <div className="flex items-center justify-center gap-1 text-green-500">
              <FaDownload />
              {app.downloads}M
            </div>
            <div className="flex items-center justify-center gap-1 text-orange-500">
              <FaStar />
              {app.ratingAvg}
            </div>
            <div>{app.size}MB</div>
          </div>
        </div>
      </div>
      <button
        onClick={() => handleUninstall(app.id)}
        className="md:px-4 px-2 py-1 md:py-2 text-xl rounded text-white font-semibold bg-green-400 mt-"
      >
        Uninstall
      </button>
    </div>
  );
};

export default InstallApp;
