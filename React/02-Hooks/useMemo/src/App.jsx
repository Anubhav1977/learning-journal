import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function expensiveTask(num) {
    console.log("Inside expensive task");
    for (let i = 0; i < 1000000000; i++) {}
    return num * 2;
  }

  let doubleVal = useMemo(() => expensiveTask(input), [input]);

  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
      <br />
      <p>Count : {count}</p>
      <br />
      <br />
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <br />
      <p>Double : {doubleVal}</p>
    </div>
  );
}

export default App;
