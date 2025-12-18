import { FC } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Gallery from "./components/Gallery/Gallery";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Services from "./components/Services/Services";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

const App: FC = () => {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/detailing" element={<Services />} />
          <Route path="/ceramic" element={<Services />} />
          <Route path="/elitewash" element={<Services />} />
          <Route path="/ppf" element={<Services />} />
          <Route path="/premiumwax" element={<Services />} />
          <Route path="/restoration" element={<Services />} />
          <Route path="/testimonial" element={<Services />} />
          <Route path="/appointment" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
