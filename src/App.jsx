import React, { useState, useEffect } from "react";

const drumPads = [
  {
    key: "Q",
    sound: "Heater 1",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3",
  },
  {
    key: "W",
    sound: "Heater 2",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3",
  },
  {
    key: "E",
    sound: "Heater 3",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3",
  },
  {
    key: "A",
    sound: "Heater 4",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3",
  },
  {
    key: "S",
    sound: "Clap",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3",
  },
  {
    key: "D",
    sound: "Open-HH",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3",
  },
  {
    key: "Z",
    sound: "Kick-n'-Hat",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3",
  },
  {
    key: "X",
    sound: "Kick",
    url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3",
  },
  {
    key: "C",
    sound: "Closed-HH",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3",
  },
];

function App() {
  const [display, setDisplay] = useState("");
  useEffect(() => {
    const handleKeyDown = (e) => {
      const keyMap = {
        81: "Q",
        87: "W",
        69: "E",
        65: "A",
        83: "S",
        68: "D",
        90: "Z",
        88: "X",
        67: "C",
      };

      const key = keyMap[e.keyCode];
      if (!key) return;

      const audio = document.getElementById(key);
      if (!audio) return;

      audio.currentTime = 0;
      audio.play();

      const pad = drumPads.find((p) => p.key === key);
      setDisplay(pad.sound);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div id="drum-machine">
      <div id="display">{display}</div>

      <div className="pads">
        {drumPads.map((pad) => (
          <div
            key={pad.key}
            className="drum-pad"
            id={pad.sound}
            onClick={() => {
              const audio = document.getElementById(pad.key);
              audio.currentTime = 0;
              audio.play();
              setDisplay(pad.sound);
            }}
          >
            {pad.key}
            <audio className="clip" id={pad.key} src={pad.url} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
