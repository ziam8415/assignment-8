import React from "react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";

const Navbar = () => {
  const link = (
    <>
      <Link to="/">
        <li className="m-2 font-semibold">Home</li>
      </Link>
      <Link to="/apps">
        <li className="m-2 font-semibold">Apps</li>
      </Link>
      <Link to="/installation">
        <li className="m-2 font-semibold">Installation</li>
      </Link>
    </>
  );
  return (
    <div className="navbar text-black shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {link}
          </ul>
        </div>
        <Link to="/">
          <a className="w-10 flex items-center justify-between">
            <img src={`../logo.png`} alt="" />
            <span className="font-semibold text-purple-600">HIRO.IO</span>
          </a>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{link}</ul>
      </div>
      <div className="navbar-end  ">
        <Link to="https://github.com/ProgrammingHero1/B12-A08-Hero-Apps.git">
          <a className="flex items-center gap-2 px-4 py-2 text-2xl rounded text-white font-bold bg-gradient-to-r from-indigo-500 to-purple-600">
            <FaGithub /> Contribute
          </a>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
