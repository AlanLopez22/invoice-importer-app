import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

interface CustomersHeaderProps {
  onAddCustomer: () => void;
}

export const CustomersHeader = ({ onAddCustomer }: CustomersHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage your customer information</h1>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onAddCustomer}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
      >
        <Plus className="h-5 w-5" />
        Add Customer
      </motion.button>
    </motion.div>
  );
};