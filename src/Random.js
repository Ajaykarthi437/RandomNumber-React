import React, { useState } from "react";
import "./Random.css"; // Assuming the CSS is in Random.css

const Random = () => {
  const [number, setNumber] = useState(null);

  const generateRandomNumber = () => {
    const newRandomNumber = Math.floor(Math.random() * 100) + 1; // Random between 1 and 100
    setNumber(newRandomNumber);
  };

  const reset = () => {
    setNumber(null);
  };

  return (
    <div className="random-container">
      <h1 className="title">Random Number Generator</h1>

      <div className="result-container">
        <h2 className="random-number">
          {number !== null ? `Generated Random Number : ${number}` : "No number generated yet"}
        </h2>
      </div>

      <div className="button-group">
        <button onClick={generateRandomNumber} className="btn-generate">
          Generate Random Number
        </button>

        <button onClick={reset} className="btn-reset">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Random;