import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CustomersEmptyStateProps {
  searchTerm: string;
}

export const CustomersEmptyState = ({ searchTerm }: CustomersEmptyStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-12"
    >
      <User className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
        {searchTerm ? 'No clients found' : 'No clients yet'}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        {searchTerm
          ? 'Try adjusting your search terms'
          : 'Import a CFDI XML invoice to auto-create your first client'}
      </p>
      {!searchTerm && (
        <Link to="/invoices">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#c41010] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors"
          >
            Import Invoice
          </motion.button>
        </Link>
      )}
    </motion.div>
  );
};
