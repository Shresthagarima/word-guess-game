import React from "react";

const rows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export default function Keyboard({ onKey, statuses }) {
  return (
    <div className="keyboard">

      {rows.map((row, index) => (
        <div className="key-row" key={index}>

          {index === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>
          )}

          {row.split("").map(letter => (
            <button
              key={letter}
              className={`key ${statuses[letter] || ""}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {index === 2 && (
            <button
              className="key wide"
              onClick={() => onKey("BACKSPACE")}
            >
              ⌫
            </button>
          )}

        </div>
      ))}

    </div>
  );
}