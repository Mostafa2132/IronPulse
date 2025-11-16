import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <Outlet>
        <ScrollRestoration />
        {children}
      </Outlet>
      <Footer />
    </>
  );
}
