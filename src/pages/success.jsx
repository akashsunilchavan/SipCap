import React from "react";
import { motion } from "framer-motion";

export default function Success() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <motion.h1
        className="text-4xl font-bold text-blue-500"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Thank You for applying for stabilized bridge loan
      </motion.h1>
    </div>
  );
}
