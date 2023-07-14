import React, { useState, useEffect } from "react";
import { style } from "../js/style";
import "./style.css";

function AnimatedText() {
  const [currentText, setCurrentText] = useState("");
  const [currentLetter, setCurrentLetter] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const texts = [
      "can help you unleash your yield potential.",
      "can tell you know how much rain your field got yesterday.",
      "can explain how you can enhance your soil health.",
      "can recommend the best fungicide for your field and rate according to the growth variability in your field.",
      "can reveal what fields are more productive and profitable, and why.",
      // Add more texts here
    ];

    let sentenceIndex = 0;
    let letterIndex = 0;
    let interval;

    const animateLetters = () => {
      setCurrentLetter(letterIndex);
      if (letterIndex < texts[sentenceIndex].length) {
        letterIndex++;
      } else {
        clearInterval(interval);
        setIsAnimating(false);
        setTimeout(() => {
          letterIndex = 0;
          sentenceIndex = (sentenceIndex + 1) % texts.length;
          setIsAnimating(true);
          startAnimation();
        }, 1000); // Delay before starting the animation for the next sentence (adjust as needed)
      }
    };

    const startAnimation = () => {
      setCurrentText(texts[sentenceIndex]);
      setIsAnimating(true);
      interval = setInterval(animateLetters, 200); // Interval between each letter animation (adjust as needed)
    };

    startAnimation();

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <h1
      className={`dashboard-heading animated-text ${isAnimating ? "fade-in" : "fade-out"}`}
      style={style.dashboardheading}
    ><span style={{ color: "#00FF96" }}>Liam </span>
      {currentText.substring(0, currentLetter + 1)}
    </h1>
  );
}

export default AnimatedText;
