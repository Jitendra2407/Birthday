// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { picture} from '../assets';
// import { Link } from 'react-router-dom'; 
// import SectionWrapper from './SectionWrapper';
// // Add your own images by putting them in the assets folder and import them.
// const images = [
//  picture,
//  picture,
//  picture,
//  picture,

// ];
// function Picture() {
//   const [loadedImages, setLoadedImages] = useState(0);

//   const handleImageLoad = () => {
//     setLoadedImages((prev) => prev + 1);
//   };
//   const allImagesLoaded = loadedImages === images.length;
//   return (
//     <SectionWrapper>
//       <Link to="/card">
        
//         <p className="absolute text-4xl font-bold text-customBlue inset-0 flex justify-center items-center text-center transform rotate-6 cursor-pointer">
//           Birthday Queen 👑💜
//         </p>
//       </Link>
//       {!allImagesLoaded && (
//         <div className="absolute inset-0 flex justify-center items-center">
//           <p className="text-xl font-medium text-gray-500">Loading images...</p>
//         </div>
//       )}
//       {images.map((image, index) => (
//         <motion.div
//           key={index}
//           className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
//             allImagesLoaded ? "opacity-100" : "opacity-0"
//           }`}
//           style={{
//             zIndex: images.length - index,
//           }}
//           initial={{
//             scale: 1,
//             rotate: Math.random() * 20 - 10,
//           }}
//           whileDrag={{
//             scale: 1.05,
//             rotate: Math.random() * 20 - 10,
//           }}
//           drag
//         >
//           <img
//             src={image}
//             alt={`Stacked image ${index + 1}`}
//             className="w-full h-full object-cover rounded-lg shadow-lg"
//             onLoad={handleImageLoad} // Increment the counter when the image loads
//           />
//         </motion.div>
//       ))}
//     </SectionWrapper>
//   );
// }

// export default Picture;


import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionWrapper from "./SectionWrapper";

// Import images from assets/pictures
import image1 from "../assets/pictures/image1.jpg";
import image2 from "../assets/pictures/image2.jpg";
import image3 from "../assets/pictures/image3.jpg";
import image4 from "../assets/pictures/image4.jpg";
import image5 from "../assets/pictures/image5.jpg";
import image6 from "../assets/pictures/image6.jpg";
import image7 from "../assets/pictures/image7.jpg";

// Put them into an array
const images = [image1, image2, image3, image4, image5, image6, image7];

function Picture() {
  const [loadedImages, setLoadedImages] = useState(0);

  const handleImageLoad = () => {
    setLoadedImages((prev) => prev + 1);
  };

  const allImagesLoaded = loadedImages === images.length;

  return (
    <SectionWrapper>
      <Link to="/card">
        <p className="absolute text-4xl font-bold text-customBlue inset-0 flex justify-center items-center text-center transform rotate-6 cursor-pointer">
          Birthday Queen 👑💜
        </p>
      </Link>

      {!allImagesLoaded && (
        <div className="absolute inset-0 flex justify-center items-center">
          <p className="text-xl font-medium text-gray-500">Loading images...</p>
        </div>
      )}

      {images.map((image, index) => (
        <motion.div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
            allImagesLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            zIndex: images.length - index,
          }}
          initial={{
            scale: 1,
            rotate: Math.random() * 20 - 10,
          }}
          whileDrag={{
            scale: 1.05,
            rotate: Math.random() * 20 - 10,
          }}
          drag
        >
          <img
            src={image}
            alt={`Stacked image ${index + 1}`}
            className="w-full h-full object-cover rounded-lg shadow-lg"
            onLoad={handleImageLoad}
          />
        </motion.div>
      ))}
    </SectionWrapper>
  );
}

export default Picture;
