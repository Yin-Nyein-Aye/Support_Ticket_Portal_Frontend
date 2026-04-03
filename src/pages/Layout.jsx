import { Outlet, useLocation } from "react-router";
import Navbar from "./../components/Navbar";
import Footer from "../components/Footer";

export default function Layout() {
  const location = useLocation();

 // You can still use isAuthPage for overflow or styling if needed
  const isAuthPage = 
      location.pathname === "/" || 
      location.pathname.includes("login") || 
      location.pathname.includes("register");

  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col min-h-0 overflow-auto">
        <Outlet />
      </div>
      {!isAuthPage && <Footer />}
      {/* <Footer /> */}
    </div>
  );
}
