import { useState } from "react";
import Avatar from "./components/avatar";
import Board from "./components/board";
import NumberGenerator from "./components/number-generator";

function App() {
  const [number, setNumber] = useState(1);

  const handleClick = () => {
    setNumber(Math.floor(Math.random() * 4) + 1);
  };
  return (
    <main className="flex w-full justify-around mt-10">
      <Avatar />
      <NumberGenerator handleClick={handleClick} number={number} />
      <Board size={8} bombPosition={{ x: 0, y: 5 }} />
      <Avatar />
    </main>
  );
}

export default App;
