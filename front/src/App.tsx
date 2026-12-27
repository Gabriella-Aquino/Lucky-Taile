import Board from "./components/board";

function App() {
  return (
    <>
      <Board size={8} bombPosition={{ x: 0, y: 5 }} />
    </>
  );
}

export default App;
