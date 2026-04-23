import React from "react";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <video autoPlay loop muted className="bg-video">
        <source src="/bg/background.mp4" type="video/mp4" />
      </video>

      <div className="text-container">
        <div className="text">
          <Typewriter
            options={{
              strings: ["HAPPY BIRTHDAY TYA 🎂"],
              autoStart: true,
              loop: true,
              delay: 100,
              deleteSpeed: 50,
            }}
          />
        </div>

        <button className="btn" onClick={() => navigate("/letter")}>
          Play Music
        </button>
      </div>
    </div>
  );
}

export default Home;
