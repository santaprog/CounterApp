import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="font-bold text-2xl p-4 text-center">Counter App</h1>

      <div className="flex m-4 justify-between">
        <button
          className="bg-blue-300 p-2 rounded-2xl cursor-pointer"
          onClick={() => setCount((count) => count + 1)}
        >
          Increment Counter
        </button>
        <button
          className="bg-blue-300 p-2 rounded-2xl cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed"
          disabled={count === 0}
          onClick={() => setCount((count) => count - 1)}
        >
          Decrement Counter
        </button>
        <button
          className="bg-blue-300 p-2 rounded-2xl cursor-pointer  disabled:bg-gray-100 disabled:cursor-not-allowed"
          disabled={count === 0}
          onClick={() => setCount(0)}
        >
          Reset Counter
        </button>
      </div>
      <div className="p-2 m-4  mx-auto text-center text-2xl bg-amber-400 rounded-2xl w-60">
        Counter {count}
      </div>
    </>
  );
}

export default App;
