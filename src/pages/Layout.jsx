import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";


const Layout = () => {
    return (
        <>
        <div className="min-h-screen flex flex-col">
         <Header />

        <div className="flex-1">
            <Outlet />
        </div>

        <Footer />
        </div>
        </>
    );
};

export default Layout;