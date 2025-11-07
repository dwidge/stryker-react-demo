import "./App.css";
import AsyncMessage from "./components/AsyncMessage";
import Counter from "./components/Counter";

function App() {
  return (
    <>
      <h1>Vitest Demo App</h1>
      <Counter />
      <AsyncMessage />
    </>
  );
}

export default App;
