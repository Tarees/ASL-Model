import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GestureToVoice from "./pages/GestureToVoice";
import About from "./pages/About";
import Contact from "./pages/Contact";
import bgVideo from "./assets/background.mp4";

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white font-sans">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1] opacity-40 fixed"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-[-1] fixed" />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gesture-to-voice" element={<GestureToVoice />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
