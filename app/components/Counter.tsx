"use client"; // useState runs in the browser, so this is a Client Component

import { useState } from "react";

// Props let the parent customize each counter instance.
type CounterProps = {
  title: string;
  step: number;        // how much each click adds
  buttonColor: string; // background color of the increment button
};

const MAX = 10; // once the count goes past this, it resets to 0

export default function Counter({ title, step, buttonColor }: CounterProps) {
  // count is the state value; setCount is the only way to change it.
  // Calling setCount tells React to re-render with the new value.
  const [count, setCount] = useState(0);

  function increment() {
    const next = count + step;
    setCount(next > MAX ? 0 : next); // reset to 0 when it exceeds 10
  }

  return (
    <div className="counter">
      <h2>{title}</h2>
      <p className="count">{count}</p>
      <button
        onClick={increment}
        style={{ backgroundColor: buttonColor, borderColor: buttonColor }}
      >
        +{step}
      </button>
    </div>
  );
}
