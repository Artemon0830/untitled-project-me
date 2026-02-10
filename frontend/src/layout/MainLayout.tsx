import {useState} from "react";
import HeaderComponent from "../components/HeaderComponent";
import {Outlet} from "react-router-dom";
import FooterComponent from "../components/FooterComponent";
import "../index.css"
import Shopping from "../components/Shopping";

const MainLayout = () => {

    return (
        <div>
            <HeaderComponent  />
            <Outlet />
            <FooterComponent />
        </div>
    );
};

export default MainLayout;
