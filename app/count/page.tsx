import Counter from "../components/Counter";

// Two instances of the same component. Each has its own separate state.
// Different props make them count by different amounts and use different colors.
export default function CountPage() {
  return (
    <div>
      <h1>Counters</h1>
      <Counter title="Count by 1" step={1} buttonColor="#0b5cad" />
      <Counter title="Count by 2" step={2} buttonColor="#2e8b57" />
    </div>
  );
}
