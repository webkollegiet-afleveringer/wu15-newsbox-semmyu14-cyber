import { Outlet, useLocation } from "react-router-dom";
import Header from "../header";
import SearchNews from "../searchNews";
import Navigaions from "../navigaions";
import { useEffect } from "react";

export default function Layout() {
    const location = useLocation();

    useEffect(function () {
    }, [location])
    return (
        <>
            <header className="home__header">
                <Header />
                {location.pathname === "/" && <SearchNews />}
            </header>
            <Outlet />
            <Navigaions />
        </>
    )
}