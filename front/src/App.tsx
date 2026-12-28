import Avatar from "./components/avatar";
import Board from "./components/board";

function App() {
  return (
    <main className="flex w-full justify-around mt-10">
      <Avatar />
      <Board size={8} bombPosition={{ x: 0, y: 5 }} />
      <Avatar />
    </main>
  );
}

export default App;
