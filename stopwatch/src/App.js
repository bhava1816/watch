import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [encapsulation, setEncapsulation] = useState(0);
  const [running, setRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const intervalRef = useRef(null);

  function start() {
    if (!running) {
      setStartTime(Date.now() - encapsulation); // resume from paused time
      intervalRef.current = setInterval(() => {
        setEncapsulation(Date.now() - startTime);
      }, 10);
      setRunning(true);
    }
  }

  function stop() {
    clearInterval(intervalRef.current);
    setRunning(false);
  }

  function reset() {
    clearInterval(intervalRef.current);
    setRunning(false);
    setEncapsulation(0);
    setStartTime(null);
  }

  // Fix the math
  const hours = Math.floor(encapsulation / (1000 * 60 * 60));
  const minutes = Math.floor((encapsulation / (1000 * 60)) % 60);
  const seconds = Math.floor((encapsulation / 1000) % 60);
  const milliseconds = Math.floor((encapsulation % 1000) / 10);

  return (
    <div className="App">
      <h1>
        {hours.toString().padStart(2, "0")}:
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}:
        {milliseconds.toString().padStart(2, "0")}
      </h1>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
