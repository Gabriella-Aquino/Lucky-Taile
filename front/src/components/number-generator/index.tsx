import { useState } from "react";
import { cn } from "../../utils";

interface NumberGenerator {
  handleClick: () => void;
  number: number;
  disabled?: boolean
}

function NumberGenerator({ handleClick, number,disabled }: NumberGenerator) {
  const numbers = [
    "assets/numbers/number 1.png",
    "assets/numbers/number 2.png",
    "assets/numbers/number 3.png",
    "assets/numbers/number 4.png",
  ];

  const [isRolling, setIsRolling] = useState(false);

  const handleAnimationEnd = () => {
    setIsRolling(false);
    handleClick();
  };

  return (
    <button
      type="button"
      onClick={() => setIsRolling(true)}
      className={cn(["w-36 aspect-square", disabled && "opacity-60"])}
      disabled={disabled || isRolling}
    >
      <img
        src={numbers[number - 1]}
        className={cn("w-full bg-cover", isRolling && "animate-roll")}
        onAnimationEnd={handleAnimationEnd}
        alt={`numero sorteado: ${number}`}
      />
    </button>
  );
}

export default NumberGenerator;
