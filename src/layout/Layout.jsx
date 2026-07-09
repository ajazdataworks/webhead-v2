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
      
      <>
  <Navbar />

  <ScrollRestoration />

  <main className="flex-1">
    {children}
  </main>

  <Footer />

  <ScrollToTop />
</>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Global Footer */}
      <Footer />

      <>
  <Navbar />

  <main className="flex-1">
    {children}
  </main>

  <Footer />

  <ScrollToTop />
</>

    </div>
  );
};

export default Layout;