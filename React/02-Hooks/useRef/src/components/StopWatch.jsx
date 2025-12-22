import React, { useRef, useState } from "react";

function StopWatch() {
  const [timer, setTimer] = useState(0);

  let timeRef = useRef(null);

  function startTimer() {
    timeRef.current = setInterval(() => {
      setTimer((prevTimer) => prevTimer + 1);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timeRef.current);
    timeRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTimer(0);
  }

  return (
    <div>
      <h1>Timer : {timer} Seconds</h1>
      <br />
      <br />
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default StopWatch;
