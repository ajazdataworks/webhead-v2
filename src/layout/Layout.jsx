import Navbar from "./Navbar";
import Footer from "../components/footer/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import ScrollRestoration from "../components/common/ScrollRestoration";
import TrainingPopupBanner from "../components/common/TrainingPopupBanner";
import WebheadChatbot from "../components/common/WebheadChatbot";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#EFE9E1]">
      {/* Global Navigation */}
      <Navbar />

      {/* Automatically scroll to top on route change */}
      <ScrollRestoration />

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Webhead AI Chatbot (Bottom-Left) */}
      <WebheadChatbot />

      {/* Floating Scroll To Top Button (Bottom-Right) */}
      <ScrollToTop />

      {/* Global Training & Research Announcement Popup */}
      <TrainingPopupBanner />
    </div>
  );
};

export default Layout;