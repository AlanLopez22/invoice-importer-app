import { useState, useEffect, useMemo } from 'react';
import { useAppStore } from '@/store';
import type { Customer } from '@/types/customer';
import { CustomerForm } from './CustomerFormPage';
import { CustomersLoading } from './CustomersLoading';
import { CustomersHeader } from './CustomersHeader';
import { CustomerSearch } from './CustomerSearch';
import { CustomersGrid } from './CustomersGrid';
import { CustomersEmptyState } from './CustomersEmptyState';

export const CustomersPage = () => {
  // Local state only
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // Store hooks - use specific selectors to prevent unnecessary re-renders
  const { customers, loading, loadCustomers } = useAppStore();

  // Load customers once on mount)
  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]); // Empty dependency array - run only once

  // Filter customers based on search term
  const filteredCustomers = useMemo(() => {
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
    );
  }, [customers, searchTerm]);

  // Event handlers
  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  };

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingCustomer(null);
  };

  const handleFormSuccess = () => {
    setIsFormOpen(false);
    setEditingCustomer(null);
    // Optionally reload customers to get fresh data
    loadCustomers();
  };

  // Show loading state
  if (loading && customers.length === 0) {
    return <CustomersLoading />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <CustomersHeader onAddCustomer={handleAddCustomer} />

      {/* Search Bar */}
      <CustomerSearch 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {/* Customers Grid */}
      <CustomersGrid 
        customers={filteredCustomers}
        onEditCustomer={handleEditCustomer}
      />

      {/* Empty State */}
      {filteredCustomers.length === 0 && !loading && (
        <CustomersEmptyState 
          searchTerm={searchTerm}
          onAddCustomer={handleAddCustomer}
        />
      )}

      {/* Customer Form Modal */}
      {isFormOpen && (
        <CustomerForm
          customer={editingCustomer}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
};