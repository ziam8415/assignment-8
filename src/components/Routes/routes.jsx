import React from "react";
import { createBrowserRouter } from "react-router";
import Roots from "../Roots";
import Home from "../../pages/Home";
import Apps from "../../pages/Apps";
import Installation from "../../pages/Installation";
import Eroor from "../../pages/Eroor";
import AppDetails from "../../pages/AppDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Roots></Roots>,
    errorElement: <Eroor></Eroor>,
    children: [
      {
        index: true,
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/apps",
        element: <Apps></Apps>,
      },
      {
        path: "/installation",
        element: <Installation></Installation>,
      },
      {
        path: "/appdetails/:id",
        element: <AppDetails></AppDetails>,
      },
    ],
  },
]);

export default router;
