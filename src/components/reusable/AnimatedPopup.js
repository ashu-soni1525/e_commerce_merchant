import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const AnimatedPopup = ({ children, isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: "1000vh", opacity: 0, scale: 0.5 }}
          animate={{ y: "0", opacity: 1, scale: 1 }}
          exit={{ y: "100vh", opacity: 0, scale: 0.5 }}
          transition={{
            duration: 0.5,
            type: "spring",
            damping: 20,
            stiffness: 120,
          }}
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 1000,
            background: "white", // Customize as needed
            padding: "1rem", // Customize as needed
            borderRadius: "10px", // Customize as needed
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)", // Customize as needed
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedPopup;
