import { motion } from "motion/react";

function App() {
  return (
    <>
      {/* Box container */}
      <div className="flex flex-col max-w-2xl mx-auto items-center">
        <motion.div
          className="w-24 h-24 bg-blue-300 m-4"
          animate={{
            scale: [1, 1.5, 1.5, 1, 1],
            rotate: [0, 0, 270, 270, 0],
            borderRadius: ["20%", "20%", "50%", "50%", "20%"],
            backgroundColor: [
              "#0000ff",
              "#ff0000",
              "#00ff00",
              "#ff00ff",
              "#0000ff",
            ],
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
            times: [0, 0.2, 0.5, 0.8, 1],
          }}
        />
      </div>
    </>
  );
}

export default App;
