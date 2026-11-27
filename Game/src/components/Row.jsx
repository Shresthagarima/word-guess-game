import React from "react";
import Tile from "./Tile";

export default function Row({ guess, result, active }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ""}
          status={result[index] || ""}
          active={active && index === guess.length}
        />
      ))}
    </div>
  );
}