import { useState } from "react";
import Avatar from "../avatar";
import NumberGenerator from "../number-generator";

interface PlayerProps {
  name: string;
  isTurn?: boolean;
  points: number;
}

function Player({ isTurn, name, points }: PlayerProps) {
  const [number, setNumber] = useState(1);

  const handleClick = () => {
    setNumber(Math.floor(Math.random() * 4) + 1);
  };
  return (
    <div className="flex flex-col gap-7">
      <Avatar />
      <span>{name}</span>
      <span>{points} pontos</span>
      <NumberGenerator
        handleClick={handleClick}
        number={number}
        disabled={!isTurn}
      />
    </div>
  );
}

export default Player;
