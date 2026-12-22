import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import { metaFor } from "./data/seo";
import About from "./pages/About/About";
import Accommodation from "./pages/Accommodation/Accommodation";
import Agritourism from "./pages/Agritourism/Agritourism";
import Booking from "./pages/Booking/Booking";
import Conference from "./pages/Conference/Conference";
import Contact from "./pages/Contact/Contact";
import Experiences from "./pages/Experiences/Experiences";
import Gallery from "./pages/Gallery/Gallery";
import Home from "./pages/Home/Home";
import NotFound from "./pages/NotFound/NotFound";
import Restaurant from "./pages/Restaurant/Restaurant";

const App = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/agritourism" element={<Agritourism />} />
          <Route path="/conference" element={<Conference />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;
