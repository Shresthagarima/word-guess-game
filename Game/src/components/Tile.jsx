import React from "react";

export default function Tile({ letter, status, active }) {
  return (
    <div
      className={`tile ${status} ${
        letter ? "filled" : ""
      } ${active ? "active" : ""}`}
    >
      {letter}
    </div>
  );
}