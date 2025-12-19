import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import { backIn, motion } from "motion/react";

import {
  boxVariants,
  menuVariants,
  buttonVariants,
} from "./animations/variants.js";

function App() {
  const [isHovered, setIsHovered] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(false);

  return (
    <>
      {/* Box container */}
      <div className="flex flex-col max-w-2xl mx-auto items-center">
        <motion.div
          className="w-24 h-24 bg-blue-300 m-4"
          varriants={boxVariants}
          animate="tiger"
          initial="lion"

          // animate={isAnimating ? 'tiger' : 'lion'}
          // onClick={() => setIsAnimating((prev) => !prev)}
        />

        <div>
          {/* NavBar */}
          <motion.div
            className="w-full h-12 bg-gray-800 flex items-center justify-center cursor-pointer rounded-lg shadow-md"
            onClick={() => setIsNavVisible((prev) => !prev)}
          >
            <span className="text-white">Toggle Nav</span>
          </motion.div>

          {/* Right-side Menu */}
          <motion.div
            className="fixed top-0 right-0 w-64 h-full bg-gray-700 flex flex-col items-center space-y-2 p-4 shadow-lg"
            variants={menuVariants}
            initial="hidden"
            animate={isNavVisible ? "visible" : "hidden"}
          >
            <motion.div>About</motion.div>
            <motion.div>Home</motion.div>
            <motion.div>Contact</motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default App;
