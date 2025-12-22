import { useEffect, useRef, useState } from "react";
import "./App.css";
import StopWatch from "./components/StopWatch";

function App() {
  const [count, setCount] = useState(0);

  // This value will not be preserved between renders
  // let val = 0; // This will reset on every render, hence we use useRef instead to make the value persistent

  // This value will be preserved between renders
  // useRef return an object with a 'current' property that can hold a mutable value
  let val = useRef(0);

  function handleIncrement() {
    setCount(count + 1);
    val.current = val.current + 1;
    console.log("Val:", val);
  }

  useEffect(() => {
    console.log("Rendered");
  });

  return (
    <div>
      {/* <button onClick={handleIncrement}>Increment</button>
      <br />
      <p>{count}</p> */}
      <StopWatch />
    </div>
  );
}

export default App;
