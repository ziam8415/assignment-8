import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useNavigate } from "react-router";

const Eroor = () => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Navbar></Navbar>
      <div className="text-center py-5 bg-[#d2d2d2]">
        <div className="flex  justify-center">
          <img src={"../error-404.png"} alt="" />
        </div>
        <h1 className="text-3xl font-semibold">Oops, page not found!</h1>
        <p className="text-gray-700 py-2">
          The page you are looking for is not available.
        </p>
        <button
          onClick={handleGoBack}
          className="px-4 py-2 text-2xl rounded text-white font-bold bg-gradient-to-r from-indigo-500 to-purple-600"
        >
          Go Back!
        </button>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Eroor;
