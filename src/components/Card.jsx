import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import "../assets/css/card.css";
import { Link } from "react-router-dom";

function Card() {
  const [cardClass, setCardClass] = useState("");
  const [isCardOpened, setIsCardOpened] = useState(false);
  const timerRef = useRef(null);

  const toggleCard = () => {
    if (cardClass === "" || cardClass === "close-half") {
      setCardClass("open-half");
      setIsCardOpened(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("open-fully");
        timerRef.current = null;
      }, 1000);
    } else {
      setCardClass("close-half");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("");
        timerRef.current = null;
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <div className="w-[400px] h-screen flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, visibility: "hidden", scale: 0.8 }}
          animate={{ opacity: 1, visibility: "visible", scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div id="card" className={`${cardClass}`} onClick={toggleCard}>
            {/* Inside of the Card */}
            {/* <div
              id="card-inside"
              className="bg-white shadow-lg rounded-lg p-6 max-w-[340px] mx-auto break-words"
            >
              <div className="wrap space-y-3 text-gray-700 text-center">
                <p className="text-2xl font-bold text-customBlue break-words">
                  💌 Happy Birthday, Ritika! 🎉
                </p>
                <p className="leading-relaxed break-words">
                  To my sweetest little sister, you make life brighter and fill
                  it with laughter. ✨
                </p>
                <p className="leading-relaxed break-words">
                  May today bring you endless surprises, your favorite treats,
                  and all the love in the world. ❤️
                </p>
                <p className="leading-relaxed break-words">
                  You’re growing into such an amazing person, and I couldn’t be
                  prouder to call you my sister. 🌸
                </p>
                <p className="leading-relaxed break-words">
                  Remember — you are cherished, adored, and destined for
                  wonderful things. 🚀
                </p>
                <p className="signed text-right font-semibold text-pink-600 mt-6 break-words">
                  With love, <br /> Your Brother 💖
                </p>
              </div>
            </div> */}
            <div
              id="card-inside"
              className="bg-white shadow-lg rounded-lg p-6 max-w-[340px] mx-auto break-words"
            >
              <div className="wrap space-y-3 text-gray-700 text-center">
                <p className="text-2xl font-bold text-customBlue">
                  💌 Happy Birthday Ritika! 🎉
                </p>
                <p>You’re the brightest star in my life ✨</p>
                <p>May your day be full of love & laughter ❤️</p>
                <p>So proud of the amazing person you’re becoming 🌸</p>
                <p>Always remember — you are deeply loved 💖</p>
                <p className="signed text-right font-semibold text-pink-600 mt-6">
                  – Your Brother 💕
                </p>
              </div>
            </div>

            {/* Front of the Card */}
            <div
              id="card-front"
              className="bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-lg shadow-xl max-w-[340px] mx-auto p-6"
            >
              <div className="wrap flex flex-col items-center justify-center text-center space-y-4 break-words">
                <h1 className="text-3xl font-extrabold text-white drop-shadow-lg break-words">
                  🎂 Happy Birthday Ritika! 🎉
                </h1>
                <p className="text-lg text-yellow-100 font-semibold italic break-words">
                  My sweetest little sister 💕
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-2xl">
                  <span>🎈</span>
                  <span>🎁</span>
                  <span>✨</span>
                  <span>🌸</span>
                  <span>💫</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Page Button */}
        {isCardOpened && (
          <motion.div
            className="-mt-[3rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <Link to="/cake">
              <p className="mt-6 px-8 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-lg rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all text-center break-words">
                🎉 Next Surprise 🎂
              </p>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Card;
