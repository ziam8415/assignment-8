import React from "react";
import Navbar from "./Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "./Footer/Footer";
import { ToastContainer } from "react-toastify";

const Roots = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">
      <Navbar className="bg-white"></Navbar>
      <div className="flex-1 bg-[#f7f4f4]">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
      <ToastContainer />
    </div>
  );
};

export default Roots;
