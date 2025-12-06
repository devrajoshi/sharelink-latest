import React from "react";
import { Box } from "@mui/material";
import { observer } from "mobx-react-lite";
import Navbar from "../common/Navbar";
import Sidebar from "./Sidebar";
import "./MainLayout.scss";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = observer(({ children }) => {
  return (
    <Box className="main-layout">
      <Navbar />
      <Box className="layout-container">
        <Sidebar />
        <main className="main-content">{children}</main>
      </Box>
    </Box>
  );
});

export default MainLayout;
