import { motion } from "motion/react";
import { useState } from "react";

const App = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col max-w-2xl mx-auto items-center">
      <motion.div
        className="w-24 h-24 bg-blue-300 m-4"
        whileHover={{ scale: 1.2 }}
        transition={{ duration: 0.3 }}
      />
      <div className="flex flex-col items-center space-y-4">
        <div
          className="w-24 h-24 bg-blue-300 m-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Hover Me
        </div>
        <motion.div
          className="w-24 h-24 bg-blue-300 m-4"
          animate={isHovered ? { rotate: 90 } : { rotate: 0 }}
        />
      </div>
    </div>
  );
};

export default App;
