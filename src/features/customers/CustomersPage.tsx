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
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const { customers, loading, loadCustomers } = useAppStore();

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const filteredCustomers = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.taxId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (c.email ?? '').toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [customers, searchTerm]
  );

  const handleFormSuccess = () => {
    setEditingCustomer(null);
    loadCustomers();
  };

  if (loading && customers.length === 0) {
    return <CustomersLoading />;
  }

  return (
    <div className="space-y-6">
      <CustomersHeader />

      <CustomerSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <CustomersGrid customers={filteredCustomers} onEditCustomer={setEditingCustomer} />

      {filteredCustomers.length === 0 && !loading && (
        <CustomersEmptyState searchTerm={searchTerm} />
      )}

      {editingCustomer && (
        <CustomerForm
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
};
