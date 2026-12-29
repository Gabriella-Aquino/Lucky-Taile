import Board from "./components/board";
import Player from "./components/player";

function App() {
  
  return (
    <main className="flex w-full justify-around mt-10">
      <Player isTurn name="Jogador 1" points={3}/>
      <Board size={8} bombPosition={{ x: 0, y: 5 }} />
      <Player name="Jogador 2" points={1}/>

    </main>
  );
}

export default App;
