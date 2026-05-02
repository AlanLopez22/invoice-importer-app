import { motion } from "framer-motion";

export const CardSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      className="bg-white dark:bg-[#242424] p-6 rounded-lg shadow-md space-y-4"
    >
      <div className="bg-gray-200 dark:bg-gray-700 h-6 rounded w-3/4"></div>
      <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-1/2"></div>
      <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-2/3"></div>
    </motion.div>
  );
};