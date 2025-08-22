import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/Home";
import MergePage from "../pages/merge/Merge";
import Word from "../pages/word/Word";
import SplitPage from "../pages/split/Split";
import About from "../pages/about/About";
import Contact from "../pages/contact/Contact";
import PrivacySection from "../pages/privasy/Privasy";
import BlogSection from "../pages/blog/Blog";

export default function mainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/merge" element={<MergePage />} />
      <Route path="/split" element={<SplitPage />} />
      <Route path="/word" element={<Word />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<PrivacySection />} />
      <Route path="/blog" element={<BlogSection />} />
    </Routes>
  );
}
