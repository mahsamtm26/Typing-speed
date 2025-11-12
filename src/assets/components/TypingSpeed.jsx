import React, { useState, useEffect } from "react";
import { Faker, fa, base } from "@faker-js/faker";

// Initialize Faker with Persian locale
const faker = new Faker({ locale: [base, fa] });

const TypingSpeed = () => {
  // -------------------- STATES --------------------
  const [text, setText] = useState(""); // Random text to type
  const [userInput, setUserInput] = useState(""); // User's typed input
  const [isStarted, setIsStarted] = useState(false); // Typing started or not
  const [elapsedTime, setElapsedTime] = useState(0); // Time passed since start
  const [startTime, setStartTime] = useState(null); // When typing started
  const [result, setResult] = useState(null); // Final result (speed, accuracy, rank)

  // -------------------- GENERATE RANDOM TEXT --------------------
  useEffect(() => {
    setText(faker.lorem.paragraph()); // Generate a Persian paragraph when component mounts
  }, []);

  // -------------------- TIMER HANDLER --------------------
  useEffect(() => {
    let timer;
    if (isStarted) {
      timer = setInterval(() => {
        setElapsedTime(((Date.now() - startTime) / 1000).toFixed(1)); // Calculate elapsed seconds
      }, 100);
    }
    return () => clearInterval(timer); // Clean up timer on stop
  }, [isStarted, startTime]);

  // -------------------- START TEST --------------------
  const handleStart = () => {
    setText(faker.lorem.paragraph()); // Generate new random text
    setUserInput("");
    setIsStarted(true);
    setStartTime(Date.now());
    setElapsedTime(0);
    setResult(null);
  };

  // -------------------- STOP TEST & CALCULATE RESULT --------------------
  const handleStop = () => {
    if (!isStarted) return;
    setIsStarted(false);

    if (!userInput.trim()) {
      setResult(null);
      alert("هیچ چیزی تایپ نکردی!"); // No input warning (Farsi)
      return;
    }

    const timeInMinutes = elapsedTime / 60;

    // Clean both texts: remove extra spaces and zero-width characters
    const cleanUserInput = userInput
      .replace(/\s+/g, " ")
      .replace(/\u200c/g, " ")
      .trim();
    const cleanText = text.replace(/\s+/g, " ").replace(/\u200c/g, " ").trim();

    // Compare each character
    const userChars = cleanUserInput.split("");
    const textChars = cleanText.split("");
    let correctChars = 0;

    for (let i = 0; i < userChars.length; i++) {
      if (userChars[i] === textChars[i]) correctChars++;
    }

    // Calculate accuracy percentage
    const accuracy =
      userChars.length > 0
        ? ((correctChars / userChars.length) * 100).toFixed(1)
        : 0;

    // Calculate typing speed in words per minute (WPM)
    const words = cleanUserInput.split(/\s+/).length;
    const wpm = Math.round(words / timeInMinutes);

    // Rank based on WPM
    let rank = "";
    if (wpm < 20) rank = "🔴 Beginner";
    else if (wpm < 40) rank = "🟠 Intermediate";
    else if (wpm < 60) rank = "🟢 Advanced";
    else rank = "🔵 Master 👑";

    // Save the final result
    setResult({ wpm, accuracy, rank });
  };

  // -------------------- HIGHLIGHT TEXT WHILE TYPING --------------------
  const renderTextWithHighlight = () => {
    const userChars = userInput.split("");
    return text.split("").map((char, idx) => {
      let colorClass = "";
      if (idx < userChars.length) {
        colorClass = char === userChars[idx] ? "text-green-600" : "text-red-600";
      }
      return (
        <span key={idx} className={colorClass}>
          {char}
        </span>
      );
    });
  };

  // -------------------- UI --------------------
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-900 p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-700">
          Persian Typing Speed & Accuracy Test ⌨️
        </h1>

        {/* Timer */}
        <div className="text-center text-lg font-semibold text-purple-600 mb-4">
          ⏱ Time: {elapsedTime} seconds
        </div>

        {/* Text to Type */}
        <div className="bg-gray-50 p-4 rounded-lg text-right leading-relaxed text-gray-800 border max-h-48 overflow-y-auto mb-4 text-lg">
          {renderTextWithHighlight()}
        </div>

        {/* Typing Input */}
        <textarea
          className="w-full h-40 mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none text-right text-lg"
          placeholder="Type here..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          disabled={!isStarted}
        />

        {/* Control Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleStart}
            disabled={isStarted}
            className={`bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-all ${
              isStarted ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Start
          </button>
          <button
            onClick={handleStop}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
          >
            Stop
          </button>
        </div>

        {/* Results Section */}
        {result && (
          <div className="mt-6 text-center text-lg font-semibold text-gray-700 space-y-2">
            <p className="text-2xl mb-1">
              Speed: <span className="font-bold">{result.wpm}</span> WPM
            </p>
            <p className="text-xl mb-1">🎯 Accuracy: {result.accuracy}%</p>
            <p className="text-xl">{result.rank}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingSpeed;
