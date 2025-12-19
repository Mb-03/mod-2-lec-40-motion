export const boxVariants = {
  // varriable name
  // initial
  lion: {
    x: 100,
    scale: 1.5,
    backgroundColor: "#0000ff",
  },
  // animate
  tiger: {
    x: 500,
    scale: 1,
    backgroundColor: "#9191f0",
    transition: { duration: 2, repeat: Infinity, repeatType: "reverse" },
  },
};

export const buttonVariants = {
  hover: {
    scale: 1.1,
  },
  tap: {
    scale: 0.95,
    backgroundColor: "#d1d1d1",
  },
};

export const menuVariants = {
  hidden: {
    x: "100%",
    transition: { duration: 0.5 },
  },
  visible: {
    x: 0,
    transition: { duration: 0.5 },
  },
};
