import React, { useRef } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Letter from "./pages/Letter"; 
import TheBirthdayLetter from "./pages/TheBirthdayLetter";
import "./App.css";

function AppWithMusic() {
  const audioRef = useRef(null);

  const playMusic = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      audioRef.current.volume = 0.3;
    }
  };

  return (
    <Router>
      <audio ref={audioRef} loop>
        <source src="/music/backsound.mp3" type="audio/mp3" />
      </audio>

      <div onClick={playMusic}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/the-birthday-letter" element={<TheBirthdayLetter />} />
        </Routes>
      </div>
    </Router>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppWithMusic />
  </React.StrictMode>
);