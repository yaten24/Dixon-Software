import React from "react";
import { motion } from "framer-motion";

const ProgressCard = ({
  progress,
}) => {
  return (
    <div
      className="
      bg-white
      border
      border-slate-300
      shadow-sm
      p-2
      mb-1
      "
    >
      <div
        className="
        flex
        justify-between
        items-center
        mb-2
        "
      >
        <span
          className="
          font-medium
          text-slate-700
          "
        >
          Entry Progress
        </span>

        <span
          className="
          font-semibold
          text-blue-600
          "
        >
          {progress}%
        </span>
      </div>

      <div
        className="
        h-3
        bg-slate-200
        overflow-hidden
        "
      >
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width:
              `${progress}%`,
          }}
          transition={{
            duration: 0.4,
          }}
          className="
          h-full
          bg-blue-600
          "
        />
      </div>
    </div>
  );
};

export default ProgressCard;