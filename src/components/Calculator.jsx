import { useState } from "react";
import Display from "./Display";
import Keypad from "./Keypad";

export default function Calculator() {
    const [input, setInput] = useState("");
    const [error, setError] = useState("");

    const handleClick = (value) => {
        setError("");
        setInput((prev) => prev + value);
    };

    const handleClear = () => {
        setInput("");
        setError("");
    };

    const handleBackspace = () => {
        setInput((prev) => prev.slice(0, -1));
    };

    const handleCalculate = () => {
        try {
            if (/[+\-*/]{2,}/.test(input) || input === "") {
                throw new Error("Invalid Expression");
            }
            const result = eval(input);
            setInput(result.toString());
        } catch {
            setError("Invalid Expression");
        }
    };

    return (
        <div className="bg-white shadow-xl rounded-2xl w-80 p-4">
            <Display input={input} error={error} />
            <Keypad
                onClick={handleClick}
                onClear={handleClear}
                onBackspace={handleBackspace}
                onCalculate={handleCalculate}
            />
        </div>
    );
}
