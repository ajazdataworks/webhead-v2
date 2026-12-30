import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Training from "./pages/Training";
import Research from "./pages/Research";
import Clients from "./pages/Clients";
import Careers from "./pages/Careers";
import HealthcareSolutions from "./pages/HealthcareSolutions";
import Contact from "./pages/Contact";
import Verify from "./pages/Verify";
import IssueCertificate from "./pages/IssueCertificate";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import CookiePolicy from "./pages/CookiePolicy";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Layout>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Business */}
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/training" element={<Training />} />
        <Route path="/research" element={<Research />} />
        <Route path="/clients" element={<Clients />} />

        {/* Healthcare */}
        <Route
          path="/healthcare-solutions"
          element={<HealthcareSolutions />}
        />

        {/* Careers */}
        <Route path="/careers" element={<Careers />} />

        {/* Legal Pages */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookies" element={<CookiePolicy />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Unlisted Certificate Verification & Private Admin Issuance */}
        <Route path="/verify" element={<Verify />} />
        <Route path="/admin/issue-certificate" element={<IssueCertificate />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export default App;