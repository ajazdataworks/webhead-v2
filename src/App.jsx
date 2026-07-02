import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Training from "./pages/Training";
import Research from "./pages/Research";
import Clients from "./pages/Clients";
import Careers from "./pages/Careers";
import HealthcareSolutions from "./pages/HealthcareSolutions";
import Contact from "./pages/Contact";

function App() {
  return (
    <Layout>
      <Routes>

        {/* Home */}

        <Route path="/" element={<Home />} />

        {/* Company */}

        <Route path="/about" element={<About />} />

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

        {/* Contact */}

        <Route path="/contact" element={<Contact />} />

      </Routes>
    </Layout>
  );
}

export default App;