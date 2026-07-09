import React from "react";
import Navbar from "./Navbar";
import Footer from "../components/footer/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import ScrollRestoration from "../components/common/ScrollRestoration";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-white">

      {/* Global Navigation */}
      <Navbar />

      {/* Automatically scroll to top on route change */}
      <ScrollRestoration />

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />

    </div>
  );
};

export default Layout;