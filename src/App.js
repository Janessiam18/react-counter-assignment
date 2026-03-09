import React, { useState } from "react";
import House from "./House";

function App() {
  const [counter, setCounter] = useState(0);

  return (
    <div style={{ padding: "20px", fontSize: "20px" }}>
      <h1>Counter Demo</h1>

      <p>Value: {counter}</p>

      <button onClick={() => setCounter(counter - 1)}>Decrease</button>
      <button onClick={() => setCounter(counter + 1)} style={{ marginLeft: 10 }}>
        Increase
      </button>

      <hr />

      <h2>House & Room Demo</h2>
      <House name="paradise" />
    </div>
  );
}

export default App;
