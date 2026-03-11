import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home/Home";
import Contact from "./pages/Contact/Contact";
import Hero from "./pages/Diensten/Hero";
import About from "./pages/Over Ons/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/service" element={<Hero />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
