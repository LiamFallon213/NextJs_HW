"use client"; // useState runs in the browser, so this is a Client Component

import { useState } from "react";

type CounterProps = {
  title: string;
  step?: number; // how much each click adds (defaults to 1)
};

export default function Counter({ title, step = 1 }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h2>{title}</h2>
      <p className="count">{count}</p>
      <button onClick={() => setCount(count + step)}>+{step}</button>
      <button className="secondary" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}
