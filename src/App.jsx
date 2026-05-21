// Element Costum sibutton
import { twMerge } from "tailwind-merge";
import React, { useState } from "react";

function CalculatorButton({ children, className, onClick, ...props }) {
  return (
    <button
      onClick={onClick}
      className={twMerge(
        "bg-gray-100 py-5 aspect-square rounded-2xl shadow-sm hover:brightness-95 hover:cursor-pointer active:brightness-90 transition-all text-gray-800 duration-100 text-3xl",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

//UI Kalculator
function Calculator() {
  const [carVal, setCarVal] = useState("");

  const isOperator = (ch) => /[+\-X÷/*]/.test(ch);

  function handleButtonClick(value) {
    setCarVal((prev) => {
      // prevent starting with an operator except minus
      if (isOperator(value) && prev === "" && value !== "-") return prev;

      // prevent duplicate operators, replace last operator if needed
      if (isOperator(value) && isOperator(prev.slice(-1))) {
        return prev.slice(0, -1) + value;
      }

      return prev + value;
    });
  }

  function handleClear() {
    setCarVal("");
  }

  function handlePercent() {
    setCarVal((prev) => prev.replace(/(\d+(?:\.\d+)?)$/g, (m) => String(Number(m) / 100)));
  }

  function handleSqrt() {
    setCarVal((prev) => prev.replace(/(\d+(?:\.\d+)?)$/g, (m) => String(Math.sqrt(Number(m)))));
  }

  function handleEqual() {
    if (!carVal) return;
    try {
      let expr = carVal;
      // handle percent literals like 50% -> (50/100)
      expr = expr.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
      // replace display operators with JS operators
      expr = expr.replace(/X/g, "*").replace(/÷/g, "/");
      // handle leading √ occurrences directly in expression (e.g. √9)
      expr = expr.replace(/√(\d+(?:\.\d+)?)/g, "Math.sqrt($1)");

      // evaluate safely using Function
      // eslint-disable-next-line no-new-func
      const result = Function('"use strict"; return (' + expr + ')')();
      setCarVal(String(result));
    } catch (e) {
      setCarVal("Error");
    }
  }

  return (
    <div className="bg-white p-5 rounded-2xl">
      <div className="text-6xl text-right bg-gray-100 p-3 rounded-xl mb-6">
        {carVal || 0}
      </div>

      <div className=" grid grid-cols-4 gap-4">
        <CalculatorButton className="bg-red-100 text-red-400" onClick={handleClear}>
          C
        </CalculatorButton>
        <CalculatorButton onClick={handlePercent}>%</CalculatorButton>
        <CalculatorButton onClick={handleSqrt}>√</CalculatorButton>
        <CalculatorButton className="bg-orange-400 text-white" onClick={() => handleButtonClick("÷")}>
          ÷
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("1")}>1</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("2")}>2</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("3")}>3</CalculatorButton>
        <CalculatorButton className="bg-orange-400 text-white" onClick={() => handleButtonClick("X")}>
          X
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("4")}>4</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("5")}>5</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("6")}>6</CalculatorButton>
        <CalculatorButton className="bg-orange-400 text-white" onClick={() => handleButtonClick("-")}>
          -
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("7")}>7</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("8")}>8</CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick("9")}>9</CalculatorButton>
        <CalculatorButton className="bg-orange-400 text-white" onClick={() => handleButtonClick("+")}>
          +
        </CalculatorButton>
        <CalculatorButton className="col-span-2 aspect-auto" onClick={() => handleButtonClick("0")}>
          0
        </CalculatorButton>
        <CalculatorButton onClick={() => handleButtonClick(".")}>.</CalculatorButton>
        <CalculatorButton className="bg-green-400 text-white" onClick={handleEqual}>=</CalculatorButton>

      </div>
    </div>
  );
}


//Mengambil UI hasil dari function Calculator
function App() {
  return (
    <div className="bg-linear-to-br from-slate-800 to-slate-950 h-dvh flex items-center justify-center">
      <Calculator />
    </div>
  )
}

export default App;

