import React from "react";
import Row from "./Row";

export default function GameBoard({
  pastGuesses, results, currentGuess, gameStatus}) {
  return (
    <div className="board">
      {Array.from({ length: 6 }, (_, index) => {
        const isPast = index < pastGuesses.length;
        const isCurrent =
          index === pastGuesses.length &&
          gameStatus === "IN_PROGRESS";

        return (
          <Row
            key={index}
            guess={
              isPast
                ? pastGuesses[index]
                : isCurrent
                ? currentGuess
                : ""
            }
            result={isPast ? results[index] : []}
            active={isCurrent}
          />
        );
      })}
    </div>
  );
}