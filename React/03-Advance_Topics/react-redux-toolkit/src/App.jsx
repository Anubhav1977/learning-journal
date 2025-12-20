import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "./features/counter/counterSlice";
import { useState } from "react";

function App() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrement() {
    dispatch(increment());
  }

  function handleDecrement() {
    dispatch(decrement());
  }

  function handleReset() {
    dispatch(reset());
  }

  function handleIncrementByAmount() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <div>
      <button className="increment-btn" onClick={handleIncrement}>
        +
      </button>
      <br />
      <span className="counter-value">{count}</span> <br />
      <br />
      <button className="decrement-btn" onClick={handleDecrement}>
        -
      </button>
      <br />
      <br />
      <input
        type="number"
        placeholder="Enter Amount"
        onChange={(e) => {
          setAmount(e.target.value);
        }}
      />
      <br />
      <br />
      <button onClick={handleIncrementByAmount}>Increment By Amount</button>
      <br />
      <button className="reset-btn" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default App;
