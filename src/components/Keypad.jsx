import Button from "./Button";
import { BackspaceIcon } from "@heroicons/react/24/outline";

export default function Keypad({ onClick, onClear, onBackspace, onCalculate }) {
  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "+"
  ];

  return (
    <div className="grid grid-cols-4 gap-2 mt-4">
      {buttons.map((btn) => (
        <Button
          key={btn}
          onClick={() => onClick(btn)}
          className="bg-gray-300 hover:bg-gray-400"
        >
          {btn}
        </Button>
      ))}

      {/* Equal */}
      <Button
        onClick={onCalculate}
        className="col-span-2 bg-green-500 hover:bg-green-600 text-white"
      >
        =
      </Button>

      {/* Clear */}
      <Button
        onClick={onClear}
        className="col-span-2 bg-red-500 hover:bg-red-600 text-white"
      >
        C
      </Button>

      {/* Backspace */}
      <Button
        onClick={onBackspace}
        className="bg-yellow-400 hover:bg-yellow-500 text-white flex justify-center"
      >
        <BackspaceIcon className="h-6 w-6" />
      </Button>
    </div>
  );
}
