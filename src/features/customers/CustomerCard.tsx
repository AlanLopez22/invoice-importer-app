import { motion } from 'framer-motion';
import { Edit, User, Mail, Phone, MapPin } from 'lucide-react';
import type { Customer } from '@/types/customer';

interface CustomerCardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  index: number;
}

export const CustomerCard = ({ customer, onEdit, index }: CustomerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
    >
      {/* Customer Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
            <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{customer.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Created {new Date(customer.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(customer)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
            title="Edit customer"
          >
            <Edit className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-3">
        {customer.rfc && (
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-gray-400 dark:text-gray-500" />
            <span className="text-gray-600 dark:text-gray-300">RFC: {customer.rfc}</span>
          </div>
        )}

        <div className="flex items-center gap-3 text-sm">
          <Mail className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-600 dark:text-gray-300">{customer.email}</span>
        </div>
        
        <div className="flex items-center gap-3 text-sm">
          <Phone className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-600 dark:text-gray-300">{customer.phone}</span>
        </div>
        
        <div className="flex items-start gap-3 text-sm">
          <MapPin className="h-4 w-4 text-gray-400 dark:text-gray-500 mt-0.5" />
          <div className="text-gray-600 dark:text-gray-300">
            <div>{customer.address?.street}</div>
            <div>
              {customer.address?.city}, {customer.address?.state} {customer.address?.zipCode}
            </div>
            <div>{customer.address?.country}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};