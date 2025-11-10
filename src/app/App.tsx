import AsyncMessage from "@/component/AsyncMessage";
import Counter from "@/component/Counter";
import "./App.css";

export function App() {
  return (
    <div id="app">
      <header>
        <nav className="flex-group-center-wrap"></nav>
      </header>
      <main>
        <Counter />
        <AsyncMessage />
      </main>
    </div>
  );
}
