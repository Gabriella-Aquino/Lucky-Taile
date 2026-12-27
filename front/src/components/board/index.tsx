import { useState } from "react";
import type { Position } from "../../types/position";
import Square from "../square";

interface BoardProps {
  size: number;
  bombPosition: Position;
  width?: number;
}

function Board({ bombPosition, size, width }: BoardProps) {
  const [chosenList, setChosenList] = useState<Position[]>([]);

  const isSame = (a: Position, b: Position) => a.x === b.x && a.y === b.y;
  const isChosen = (curentPosition: Position) =>
    chosenList.some((position) => isSame(curentPosition, position));
  const isEndGame = () => {
    isChosen(bombPosition);
  };

  const onclick = (position: Position) => {
    if (isChosen(position) || isEndGame()) return;

    setChosenList((prev) => [...prev, position]);
  };

  return (
    <div
      className="grid gap-1 max-w-[520px]"
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, width }}
    >
      {Array.from({ length: size }, (_, y) =>
        Array.from({ length: size }, (_, x) => (
          <Square
            key={`${x}-${y}`}
            onClick={() => onclick({ x, y })}
            isChosen={isChosen({ x, y })}
            isBomb={isSame({ x, y }, bombPosition)}
          />
        )),
      )}
    </div>
  );
}

export default Board;
