import { motion } from 'framer-motion';
import type { Customer } from '@/types/customer';
import { CustomerCard } from './CustomerCard';

interface CustomersGridProps {
  customers: Customer[];
  onEditCustomer: (customer: Customer) => void;
}

export const CustomersGrid = ({ customers, onEditCustomer }: CustomersGridProps) => {
  if (customers.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {customers.map((customer, index) => (
        <CustomerCard
          key={customer.id}
          customer={customer}
          onEdit={onEditCustomer}
          index={index}
        />
      ))}
    </motion.div>
  );
};