// import React, { useState } from 'react'
// import { motion } from 'framer-motion'
// import { useNavigate } from 'react-router-dom'

// function Home() {
//     const [visibleCount, setVisibleCount] = useState(1)
//     const navigate = useNavigate()
//     const sentences = [
//     "Hi Ritika",
//     "I have something to show you:)"
//   ]

//   const handleClick = () => {
//     if (visibleCount < sentences.length) {
//       setVisibleCount(visibleCount + 1)
//     } else {
//       navigate('/pictures')
//     }
//   }
//   return (
//     <div 
//       className="flex flex-col min-h-screen  cursor-pointer w-full items-center justify-center over-flow-clip" 
//       onClick={handleClick}
//     >
//       <div className="w-[90%] max-w-[400px] px-8">
//         {sentences.slice(0, visibleCount).map((sentence, index) => (
//           <motion.p
//             key={index}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 1.2 }}
//             className="text-4xl font-bold text-customBlue drop-shadow-lg"
//           >
//             {sentence}
//           </motion.p>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Home

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Home() {
  const [visibleCount, setVisibleCount] = useState(1);
  const navigate = useNavigate();

  // Personalized sentences for Ritika
  const sentences = [
    "Hi Ritika 💜",
    "Today is a little special…",
    "So I made something just for you 🎁",
    "Click again when you’re ready 👉",
  ];

  const handleClick = () => {
    if (visibleCount < sentences.length) {
      setVisibleCount(visibleCount + 1);
    } else {
      navigate("/pictures");
    }
  };

  return (
    <div
      className="flex flex-col min-h-screen cursor-pointer w-full items-center justify-center overflow-clip bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100"
      onClick={handleClick}
    >
      <div className="w-[90%] max-w-[400px] px-8 flex flex-col gap-6 text-center">
        {sentences.slice(0, visibleCount).map((sentence, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.3 }}
            className="text-3xl sm:text-4xl font-bold text-customBlue drop-shadow-lg"
          >
            {sentence}
          </motion.p>
        ))}
      </div>

      {/* Small hint to click */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 text-lg text-gray-600"
      >
        (tap anywhere ✨)
      </motion.p>
    </div>
  );
}

export default Home;
