import Counter from "../components/Counter";

// Two instances of the same component. Each has its own separate state,
// and the different `step` props make them count by different amounts.
export default function CountPage() {
  return (
    <div>
      <h1>Counters</h1>
      <Counter title="Count by 1" step={1} />
      <Counter title="Count by 5" step={5} />
    </div>
  );
}
