import React, { useState, useEffect } from "react";
import "./style.css";

function AnimatedText() {
  const [currentText, setCurrentText] = useState("");
  const [isFading, setIsFading] = useState(false);

  const texts = [
    "Liam can help you unleash your yield potential",
    "Transform your business",
    "Boost your productivity",
    "Drive innovation",
    // Add more texts here
  ];

  let currentSentenceIndex = 0;
  let currentLetterIndex = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      if (
        !isFading &&
        currentLetterIndex < texts[currentSentenceIndex].length
      ) {
        setCurrentText(
          (prevText) =>
            prevText + texts[currentSentenceIndex][currentLetterIndex]
        );
        currentLetterIndex++;
      } else if (
        !isFading &&
        currentSentenceIndex === texts.length - 1 &&
        currentLetterIndex === texts[currentSentenceIndex].length
      ) {
        setIsFading(true);
        setTimeout(() => {
          setIsFading(false);
          setCurrentText("");
          currentLetterIndex = 0;
          currentSentenceIndex = 1;
        }, 1000);
      } else if (
        !isFading &&
        currentLetterIndex === texts[currentSentenceIndex].length
      ) {
        setIsFading(true);
        setTimeout(() => {
          setIsFading(false);
          setCurrentText("");
          currentLetterIndex = 0;
          currentSentenceIndex++;
        }, 1000);
      }
    }, 100);
    alert(interval);
    return () => clearInterval(interval);
  }, [currentSentenceIndex, currentLetterIndex, isFading]);

  return (
    <div>
      <h1 className={`animated-text ${isFading ? "fade-out" : "fade-in"}`}>
        {currentText}
      </h1>
    </div>
  );
}

export default AnimatedText;

