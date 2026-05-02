import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/About";
import Quote from "./pages/Quote";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/solutions/:slug" element={<ServiceDetails />} />
        
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;