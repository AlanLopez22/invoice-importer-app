import { motion } from 'framer-motion';

export const CustomersHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Clients</h1>
      <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
        Clients are automatically created when you import a CFDI XML. You can update their contact information here.
      </p>
    </motion.div>
  );
};
