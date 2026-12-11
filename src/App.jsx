import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Advantages from "./pages/Advantages";
import Installation from "./pages/Installation";
import Certification from "./pages/Certification";
import Projects from "./pages/Projects";
import Gallery from "./pages/Gallery";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/produk" element={<Products />} />
        <Route path="/produk/:slug" element={<ProductDetail />} />
        <Route path="/keunggulan" element={<Advantages />} />
        <Route path="/instalasi" element={<Installation />} />
        <Route path="/sertifikasi" element={<Certification />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/galeri" element={<Gallery />} />
        <Route path="/harga" element={<Pricing />} />
        <Route path="/kontak" element={<Contact />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
