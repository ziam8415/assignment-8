import React from "react";
import { createBrowserRouter } from "react-router";
import Roots from "../Roots";
import Home from "../../pages/Home";
import Apps from "../../pages/Apps";
import Installation from "../../pages/Installation";
import Eroor from "../../pages/Eroor";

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
    ],
  },
]);

export default router;
