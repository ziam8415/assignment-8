import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useNavigate } from "react-router";

const AppsNotFund = () => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };
  return (
    <div className="text-center p-10">
      <div className="flex items-center justify-center ">
        <img src="../App-Error.png" alt="" />
      </div>
      <h1 className="text-3xl font-semibold">OPPS!! APP NOT FOUND</h1>
      <p className="text-gray-700 py-2">
        The App you are requesting is not found on our system. please try
        another apps
      </p>
      <button
        onClick={handleGoBack}
        className="px-4 py-2 text-2xl rounded text-white font-bold bg-gradient-to-r from-indigo-500 to-purple-600"
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppsNotFund;
