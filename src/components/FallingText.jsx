import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const text = "Welcome";

const containerStyle = {
  height: "100vh",
  width: "100%",
  overflow: "hidden",
  background: "#dbeafe", // light grayish-blue
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const getRandom = (min, max) => Math.random() * (max - min) + min;

const FallingText = () => {
  const [dropped, setDropped] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDropped(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={containerStyle}>
      <div style={{ display: "flex", gap: "0.2em" }}>
        {text.split("").map((char, index) => {
          const randomDelay = getRandom(0, 0.8);

          return (
            <motion.div
              key={index}
              initial={{ y: -300, opacity: 0 }}
              animate={
                dropped
                  ? {
                      y: [ -300, 0, -20, 0, -8, 0 ],
                      opacity: 1,
                      transition: {
                        delay: randomDelay,
                        duration: 1.2,
                        ease: "easeOut",
                      },
                    }
                  : { y: -300, opacity: 0 }
              }
              style={{
                fontSize: "4rem",
                fontWeight: "800",
                color: "#1e293b", // dark text
                textShadow: "2px 4px 12px rgba(0, 0, 0, 0.25)",
              }}
            >
              {char}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FallingText;
