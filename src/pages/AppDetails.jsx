import React, { useState } from "react";
import { useParams } from "react-router";
import useData from "../Hooks/useData";
import SkeletonLoader from "../components/skeletonLoader";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { loadDownloads, updateDownloadList } from "../utilites/localStoreg";
import { ToastContainer, toast } from "react-toastify";

const AppDetails = () => {
  const { id } = useParams();
  //console.log(id);
  const { data, loading } = useData();
  //console.log(data);
  const product = data.find((d) => d.id === Number(id));
  //console.log(product);

  const handelInstallBtn = () => {
    updateDownloadList(product);
    window.location.reload();
    toast("App Installing");
  };
  const installed = loadDownloads();
  const [isInstalled, setIsInstalled] = useState(
    installed.find((app) => app.id === Number(id))
  );

  console.log(isInstalled, id);

  return (
    <div>
      {loading ? (
        <SkeletonLoader />
      ) : (
        <div>
          <div className="flex items-center md:w-10/12 mx-auto pl-2 gap-3">
            <div className="w-3/12 justify-center items-center ">
              <img className="rounded-xl" src={`.${product.image}`} alt="" />
            </div>
            <div className=" w-full md:pl-5">
              <div>
                <h1 className="md:text-3xl font-bold">{product.title}</h1>
                <p className="text-xs text-gray-500 font-semibold md:py-3">
                  Developed by :{" "}
                  <span className="text-purple-500">{product.companyName}</span>
                </p>
              </div>
              <div className="flex gap-5">
                <div className="flex flex-col justify-center items-center">
                  <img src="../icon-downloads.png" alt="" />
                  <p className="text-xs text-gray-500 font-semibold md:pt-2">
                    Downloads
                  </p>
                  <h1 className="md:text-3xl font-bold">
                    {product.downloads}M
                  </h1>
                </div>
                <div className="flex flex-col justify-center items-center">
                  <img src="../icon-ratings.png" alt="" />
                  <p className="text-xs text-gray-500 font-semibold md:pt-2">
                    Average Ratings
                  </p>
                  <h1 className="md:text-3xl font-bold">{product.ratingAvg}</h1>
                </div>
                <div className="flex flex-col justify-center items-center">
                  <img src="../icon-review.png" alt="" />
                  <p className="text-xs text-gray-500 font-semibold md:pt-2">
                    Total Reviews
                  </p>
                  <h1 className="md:text-3xl font-bold">{product.reviews}</h1>
                </div>
              </div>
              <button
                disabled={isInstalled}
                onClick={() => handelInstallBtn(product)}
                className={`px-4 py-2 text-xl rounded text-white font-semibold  hover:scale-110 mt-2 ${
                  isInstalled ? "bg-gray-700" : "bg-green-400"
                }`}
              >
                {isInstalled ? "Installed" : "Install Now"}({product.size} mb)
              </button>
            </div>
          </div>

          <div className=" ">
            <h1 className="text-2xl font-bold p-3">Ratings</h1>
            <div className="mx-auto">
              <ResponsiveContainer width="90%" height={300}>
                <BarChart data={product.ratings} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" reversed />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    barSize={30}
                    fill="#f59e0b"
                    radius={[5, 5, 5, 5]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="w-10/12 mx-auto pt-5 pb-10">
            <h1 className="font-semibold">Description</h1>
            <p className="text-gray-500 py-3">{product.description}</p>
            <p className="text-gray-500">
              In today’s rapidly evolving digital landscape, the way we interact
              with technology has completely transformed how we live, work, and
              connect with one another. This application represents the next
              stage of that transformation—a seamless blend of innovation,
              usability, and intelligent design that places the user at the
              center of every interaction. Built with precision and a deep
              understanding of modern user needs, this app serves as both a
              daily utility and a long-term companion that enhances
              productivity, entertainment, and creativity. Whether you are
              managing your schedule, communicating with others, exploring new
              ideas, or simply seeking a more organized digital life, this
              platform adapts to your habits and grows with you over time.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppDetails;
