import { motion } from 'framer-motion';
import { Edit, User, Mail, Phone, MapPin } from 'lucide-react';
import type { Customer } from '@/types/customer';

interface CustomerCardProps {
  customer: Customer;
  onEdit: (customer: Customer) => void;
  index: number;
}

export const CustomerCard = ({ customer, onEdit, index }: CustomerCardProps) => {
  const addr = customer.address;
  const addressLine = addr
    ? [
        [addr.street, addr.exteriorNumber].filter(Boolean).join(' '),
        addr.interiorNumber ? `Int. ${addr.interiorNumber}` : '',
        addr.neighborhood,
        addr.city,
        addr.state,
        addr.country,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white dark:bg-[#242424] rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#c41010]/15 dark:bg-[#c41010]/20 p-2 rounded-full shrink-0">
            <User className="h-6 w-6 text-[#c41010] dark:text-[#e05555]" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight">
              {customer.name}
            </h3>
            <span className="inline-block mt-0.5 font-mono text-xs bg-gray-100 dark:bg-[#c41010]/15 text-gray-600 dark:text-[#e05555] px-1.5 py-0.5 rounded">
              {customer.taxId}
            </span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onEdit(customer)}
          className="p-2 text-gray-400 hover:text-[#c41010] hover:bg-[#c41010]/10 dark:hover:bg-[#c41010]/20 rounded-lg transition-colors"
          title="Edit contact info"
        >
          <Edit className="h-4 w-4" />
        </motion.button>
      </div>

      {/* Contact */}
      <div className="space-y-2.5">
        {customer.email && (
          <div className="flex items-center gap-2.5 text-sm">
            <Mail className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0" />
            <span className="text-gray-600 dark:text-gray-300 truncate">{customer.email}</span>
          </div>
        )}

        {customer.phone && (
          <div className="flex items-center gap-2.5 text-sm">
            <Phone className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0" />
            <span className="text-gray-600 dark:text-gray-300">{customer.phone}</span>
          </div>
        )}

        {addressLine && (
          <div className="flex items-start gap-2.5 text-sm">
            <MapPin className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
            <span className="text-gray-600 dark:text-gray-300 leading-snug">{addressLine}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
