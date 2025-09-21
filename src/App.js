import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


// Components
import Header from "./components/Header";
import HeroSection from "./components/Herosection";
import AboutUs from "./components/AboutUs";
import Rooms from "./components/Rooms";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
  <Header />

  <Routes>
    <Route path="/" element={<HeroSection />} />
    <Route path="/home" element={<HeroSection />} />
    <Route path="/aboutus" element={<AboutUs />} />
    <Route path="/rooms" element={<Rooms />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>

  <Footer />
</BrowserRouter>


  );
}

export default App;
