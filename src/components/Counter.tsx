import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        margin: "1rem",
        borderRadius: "8px",
      }}
    >
      <h2>Counter Component</h2>
      <p>
        Count: <span data-testid="count-display">{count}</span>
      </p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button
        onClick={() => setCount((c) => c - 1)}
        style={{ marginLeft: "0.5rem" }}
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)} style={{ marginLeft: "0.5rem" }}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
