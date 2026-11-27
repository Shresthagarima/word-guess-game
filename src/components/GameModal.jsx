import React from "react";

export default function GameModal({ status, solution, onRestart}) {
  if (status === "IN_PROGRESS") return null;

  return (
    <div className="modal-background">
      <div className="modal">

        <h2>
          {status === "WON"
            ? "Congratulations!"
            : "Game Over!"}
        </h2>

        <p>
          {status === "WON"
            ? "You guessed the correct word!"
            : "The correct word was:"}
        </p>

        <h2 className="solution">{solution}</h2>

        <button onClick={onRestart}>
          Play Again
        </button>

      </div>
    </div>
  );
}