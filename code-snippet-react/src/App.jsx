import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
import CustomSoftware from "./pages/CustomSoftware";
import DigitalMarketing from "./pages/DigitalMarketing";
import ProjectManagement from "./pages/ProjectManagement";
import HostingMaintenance from "./pages/HostingMaintenance";
import TrainingConsultancy from "./pages/TrainingConsultancy";

import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        {/* Service Detail Pages */}
        <Route path="/custom-software" element={<CustomSoftware />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/project-management" element={<ProjectManagement />} />
        <Route path="/hosting-maintenance" element={<HostingMaintenance />} />
        <Route path="/training-consultancy" element={<TrainingConsultancy />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
