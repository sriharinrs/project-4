import { useEffect } from "react";
import "./App.css";
import About from "./pages/About";
import Home from "./pages/Home";
import Solution from "./pages/Solution";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  useEffect(() => {
    // Load Font Awesome for the icons used throughout the site
    if (!document.getElementById("fa-cdn-link")) {
      const link = document.createElement("link");
      link.id = "fa-cdn-link";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css";
      document.head.appendChild(link);
    }
  }, []);

     return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solution" element={<Solution />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
  
      </Routes>
    </BrowserRouter>

     );
}