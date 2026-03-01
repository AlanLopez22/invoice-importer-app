import { motion } from "framer-motion";

export const TableSkeleton = ({ rows = 5 }: { rows?: number }) => {
  return (
    <div className="space-y-3">
      {[...Array(rows)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 0.8, 
            repeat: Infinity, 
            repeatType: "reverse",
            delay: index * 0.1 
          }}
          className="flex space-x-4"
        >
          <div className="bg-gray-200 dark:bg-gray-700 h-12 rounded flex-1"></div>
          <div className="bg-gray-200 dark:bg-gray-700 h-12 rounded flex-1"></div>
          <div className="bg-gray-200 dark:bg-gray-700 h-12 rounded flex-1"></div>
          <div className="bg-gray-200 dark:bg-gray-700 h-12 rounded flex-1"></div>
        </motion.div>
      ))}
    </div>
  );
};