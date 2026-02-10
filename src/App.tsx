"use client";
import { useState } from "react";
import Hearts from "./Hearts";
import "./App.css";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);

    // Save response to localStorage
    const responseData = {
      answer: "YES! 💕",
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("valentine_response", JSON.stringify(responseData));

    // Log to console with prominent styling
    console.log(
      "%c🎉 SHE SAID YES! 🎉",
      "font-size: 30px; font-weight: bold; color: #ff69b4; text-shadow: 2px 2px 4px #000;"
    );
    console.log(
      "%cResponse saved at: " + responseData.date,
      "font-size: 16px; color: #667eea; font-weight: bold;"
    );
    console.log("Full response data:", responseData);

    // Create sparkle effect
    createSparkles();
  };

  const createSparkles = () => {
    const container = document.querySelector(".valentine-container");
    if (!container) return;

    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        container.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1000);
      }, i * 50);
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "u sureeee?",
      "what if ekdamai maya le sode ",
      "pretty please",
      "with puppy eyes",
      "PLEASE POOKIE",
      "tara",
      "marxu ma ",
      "mare ma",
      "Yep im dead",
      "ok ur talking to mero bhoot aba ",
      "please",
      ":(",
      "PRETTY PLEASE",
      "no",
      "dont do me like that",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <>
      <Hearts />
      <div className="valentine-container -mt-16 flex h-screen flex-col items-center justify-center">
        {yesPressed ? (
          <div className="valentine-card flex flex-col items-center">
            <img
              src="https://media.tenor.com/XrML1iLtbbMAAAAM/yes-yess.gif"
              alt="Celebration"
              className="success-gif"
            />
            <div className="success-message my-4 text-4xl font-bold">
              WOOOOOOO!!! I love you pookie!! ;))
            </div>
          </div>
        ) : (
          <div className="valentine-card flex flex-col items-center">
            <img
              className="valentine-image h-[200px]"
              src="https://i.pinimg.com/originals/c2/9e/8c/c29e8c7891cf1eae56170e5e6c478c94.jpg"
              alt="Cute character"
            />
            <h1 className="my-4 text-4xl">Will you be my Valentine?</h1>
            <div className="flex items-center gap-4">
              <button
                className="yes-button"
                style={{ fontSize: yesButtonSize }}
                onClick={handleYesClick}
              >
                Yes
              </button>
              <button onClick={handleNoClick} className="no-button">
                {noCount === 0 ? "No" : getNoButtonText()}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
