import { useState } from "react";
import { buttonMarginLeftStyle, counterContainerStyle } from "./Counter.styles";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={counterContainerStyle}>
      <h2>Counter Component</h2>
      <p>
        Count: <span data-testid="count-display">{count}</span>
      </p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button
        onClick={() => setCount((c) => c - 1)}
        style={buttonMarginLeftStyle}
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)} style={buttonMarginLeftStyle}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
