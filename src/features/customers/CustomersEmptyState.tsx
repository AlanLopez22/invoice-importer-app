import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface CustomersEmptyStateProps {
  searchTerm: string;
  onAddCustomer: () => void;
}

export const CustomersEmptyState = ({ searchTerm, onAddCustomer }: CustomersEmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-12"
    >
      <User className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        {searchTerm ? 'No customers found' : 'No customers yet'}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        {searchTerm 
          ? 'Try adjusting your search terms' 
          : 'Get started by creating your first customer'
        }
      </p>
      {!searchTerm && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddCustomer}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Add Your First Customer
        </motion.button>
      )}
    </motion.div>
  );
};