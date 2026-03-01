import { motion } from 'framer-motion';

export const SkeletonLoader = () => {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, index) => (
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
          className="bg-gray-200 dark:bg-gray-700 h-16 rounded-lg"
        />
      ))}
    </div>
  );
};