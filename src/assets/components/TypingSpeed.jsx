import React, { useState, useEffect } from "react";
import { Faker, fa, base } from "@faker-js/faker";

const faker = new Faker({ locale: [base, fa] });

const TypingSpeed = () => {
  const [text, setText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [result, setResult] = useState(null);

  // تولید متن رندوم در شروع
  useEffect(() => {
    setText(faker.lorem.paragraph());
  }, []);

  // تایمر
  useEffect(() => {
    let timer;
    if (isStarted) {
      timer = setInterval(() => {
        setElapsedTime(((Date.now() - startTime) / 1000).toFixed(1));
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isStarted, startTime]);

  const handleStart = () => {
    setText(faker.lorem.paragraph());
    setUserInput("");
    setIsStarted(true);
    setStartTime(Date.now());
    setElapsedTime(0);
    setResult(null);
  };

  const handleStop = () => {
    if (!isStarted) return;
    setIsStarted(false);

    if (!userInput.trim()) {
      setResult(null);
      alert("هیچ چیزی تایپ نکردی!");
      return;
    }

    const timeInMinutes = elapsedTime / 60;

    const cleanUserInput = userInput
      .replace(/\s+/g, " ")
      .replace(/\u200c/g, " ")
      .trim();
    const cleanText = text.replace(/\s+/g, " ").replace(/\u200c/g, " ").trim();

    const userChars = cleanUserInput.split("");
    const textChars = cleanText.split("");
    let correctChars = 0;
    for (let i = 0; i < userChars.length; i++) {
      if (userChars[i] === textChars[i]) correctChars++;
    }

    const accuracy =
      userChars.length > 0
        ? ((correctChars / userChars.length) * 100).toFixed(1)
        : 0;

    const words = cleanUserInput.split(/\s+/).length;
    const wpm = Math.round(words / timeInMinutes);

    let rank = "";
    if (wpm < 20) rank = "🔴 مبتدی";
    else if (wpm < 40) rank = "🟠 متوسط";
    else if (wpm < 60) rank = "🟢 پیشرفته";
    else rank = "🔵 اوستا 👑";

    setResult({ wpm, accuracy, rank });
  };

  // تابع نمایش متن با رنگ حروف درست/اشتباه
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

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-900 p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-700">
          تست سرعت و دقت تایپ فارسی ⌨️
        </h1>

        {/* تایمر */}
        <div className="text-center text-lg font-semibold text-purple-600 mb-4">
          ⏱ زمان: {elapsedTime} ثانیه
        </div>

        {/* متن تست */}
        <div className="bg-gray-50 p-4 rounded-lg text-right leading-relaxed text-gray-800 border max-h-48 overflow-y-auto mb-4 text-lg">
          {renderTextWithHighlight()}
        </div>

        {/* ورودی تایپ */}
        <textarea
          className="w-full h-40 mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none text-right text-lg"
          placeholder="...اینجا تایپ کنید"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          disabled={!isStarted}
        />

        {/* دکمه‌ها */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleStart}
            disabled={isStarted}
            className={`bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-all ${
              isStarted ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            شروع
          </button>
          <button
            onClick={handleStop}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
          >
            پایان
          </button>
        </div>

        {/* نتیجه */}
        {result && (
          <div className="mt-6 text-center text-lg font-semibold text-gray-700 space-y-2">
            <p className="text-2xl mb-1">
              سرعت شما: <span className="font-bold">{result.wpm}</span> کلمه/دقیقه
            </p>
            <p className="text-xl mb-1">🎯 دقت تایپ: {result.accuracy}%</p>
            <p className="text-xl">{result.rank}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingSpeed;
