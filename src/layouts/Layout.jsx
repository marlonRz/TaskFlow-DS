import Header from "./header/Header";
import Footer from "./footer/Footer";
import { Outlet } from "react-router";
import Topbar from "../components/Topbar";

const Layout = () => {
    return (
        <div>
            <div className="flex h-screen">
                <Header />
                <div className="flex-1 flex flex-col">
                    {/* Topbar */}
                    <Topbar />
                    <main className="bg-[linear-gradient(170deg,rgba(255,255,255,1)_0%,rgba(237,221,237,1)_79%,rgba(250,167,250,1)_100%)] p-6 overflow-y-auto">
                         <Outlet/>
                    </main>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Layout;