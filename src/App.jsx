import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";

// Only 6 possible words
const WORDS = [ "PLANT","CRANE","APPLE","GRAPE","BREAD","CHAIR"];
const DEFAULT_WORD = "PLANT";
export default function App() {
  const [solutionWord, setSolutionWord] = useState(DEFAULT_WORD);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  // Evaluate letters in a guess
  function evaluateGuess(guess, solution) {
    const result = Array(5).fill("absent");
    const remaining = solution.split("");

    // Check correct positions first
    guess.split("").forEach((letter, index) => {
      if (letter === solution[index]) {
        result[index] = "correct";
        remaining[index] = null;
      }
    });

    // Check letters in different positions
    guess.split("").forEach((letter, index) => {
      if (result[index] === "correct") return;

      const found = remaining.indexOf(letter);

      if (found !== -1) {
        result[index] = "present";
        remaining[found] = null;
      }
    });

    return result;
  }

  // Handle keyboard input
  function handleKey(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    // Backspace
    if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }

    // Enter
    if (key === "ENTER") {
      if (currentGuess.length !== 5) return;

      const evaluation = evaluateGuess(
        currentGuess,
        solutionWord
      );

      const updatedGuesses = [...pastGuesses, currentGuess];

      setPastGuesses(updatedGuesses);
      setResults((prev) => [...prev, evaluation]);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    // Accept only letters A-Z
    if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((prev) =>
        prev.length < 5 ? prev + key : prev
      );
    }
  }

  // Physical keyboard support
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      } else if (event.key === "Enter") {
        handleKey("ENTER");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKey]);

  // Keyboard color synchronization
  const keyboardStatuses = useMemo(() => {
    const priority = {
      absent: 1,
      present: 2,
      correct: 3
    };

    const statuses = {};

    pastGuesses.forEach((guess, guessIndex) => {
      guess.split("").forEach((letter, index) => {
        const status = results[guessIndex][index];

        if (
          !statuses[letter] ||
          priority[status] > priority[statuses[letter]]
        ) {
          statuses[letter] = status;
        }
      });
    });

    return statuses;
  }, [pastGuesses, results]);

  // Restart game with a random word
  function restartGame() {
    let newWord;

    do {
      newWord = WORDS[
        Math.floor(Math.random() * WORDS.length)
      ];
    } while (newWord === solutionWord);

    setCurrentGuess("");
    setPastGuesses([]);
    setResults([]);
    setGameStatus("IN_PROGRESS");
    setSolutionWord(newWord);
  }

  return (
    <div className="app">
      <header>
        <h1>WORD GUESS GAME</h1>
        <p>Guess the hidden five-letter word!</p>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        results={results}
        currentGuess={currentGuess}
        gameStatus={gameStatus}
      />

      <Keyboard
        onKey={handleKey}
        statuses={keyboardStatuses}
      />

      <button className="restart" onClick={restartGame}>
        New Game
      </button>

      <GameModal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}
