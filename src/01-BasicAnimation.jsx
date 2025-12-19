import { motion } from "motion/react";

const App = () => {
  return (
    <div className="flex flex-col max-w-2xl mx-auto items-center">
      <motion.div
        className="w-24 h-24 bg-blue-300 m-2"
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 2 }}
      />
      <motion.div
        className="w-24 h-24 bg-red-300 m-4"
        animate={{ rotate: 360 }}
        initial={{ rotate: 0 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 4,
        }}
      />
      <motion.div
        className="w-24 h-24 bg-red-300 m-4"
        animate={{ scale: 1.5, x: 200, opacity: 1 }}
        initial={{ scale: 1 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
};

export default App;
