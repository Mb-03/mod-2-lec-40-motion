import { motion, useAnimation } from "motion/react";

function App() {
  const controls = useAnimation();
  const moveRight = () => {
    controls.start({ x: 600, transition: { duration: 2 } });
  };
  const moveLeft = () => {
    controls.start({ x: -100 });
  };

  const moveUp = () => {
    controls.start({ y: -100 });
  };
  const moveDown = () => {
    controls.start({ y: 100 });
  };

  const makeCircle = () => {
    controls.start({ borderRadius: "50%" });
  };

  const stopAnimation = () => {
    controls.stop();
  };

  const makeSquare = () => {
    controls.start({ borderRadius: "0%" });
  };

  return (
    <>
      {/* Box container */}
      <div className="flex flex-col max-w-2xl mx-auto items-center">
        <motion.div className="w-24 h-24 bg-blue-300 m-4" animate={controls} />
        {/* Control Buttons */}
        <div className="flex space-x-2 mt-4">
          <button className="p-2 bg-gray-300 rounded" onClick={moveRight}>
            Move Right
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={moveLeft}>
            Move Left
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={moveUp}>
            Move Up
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={moveDown}>
            Move Down
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={makeSquare}>
            Make Square
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={makeCircle}>
            Make Circle
          </button>
          <button className="p-2 bg-gray-300 rounded" onClick={stopAnimation}>
            Stop
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
