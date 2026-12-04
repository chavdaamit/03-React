import React from "react";
import { Outlet } from "react-router-dom";
import NavbarComponents from "../components/ui/Navbar";

const MainLayout = () => {
  return (
    <>
      <NavbarComponents />
      <Outlet />
    </>
  );
};

export default MainLayout;
