import { cn } from "../../utils";

interface SquareProps {
  isChosen: boolean;
  isBomb: boolean;
  onClick: () => void;
}

function Square({ isBomb, isChosen, onClick }: SquareProps) {
  return (
    <button
      type="button"
      className={cn(
        "aspect-square bg-blue-400 rounded-md",
        isChosen && "bg-pink-700",
        isChosen && isBomb && "bg-red-600",
      )}
      onClick={onClick}
    />
  );
}

export default Square;
