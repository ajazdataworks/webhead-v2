import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Research from "./pages/Research";
import Training from "./pages/Training";
import Careers from "./pages/Careers";
import Clients from "./pages/Clients";
import MedicalTourism from "./pages/MedicalTourism";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/solutions" element={<Solutions />} />
        <Route path="/industries" element={<Clients />} />
        <Route path="/workforce" element={<Training />} />
        <Route path="/research" element={<Research />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Future Pages */}

        <Route path="/careers" element={<Careers />} />
        <Route
          path="/medical-tourism"
          element={<MedicalTourism />}
        />
      </Routes>
    </Layout>
  );
}

export default App;