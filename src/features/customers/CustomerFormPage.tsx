import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin } from 'lucide-react';
import type { Customer, UpdateCustomerRequest } from '@/types';
import { useAppStore, useUI } from '@/store';

interface CustomerFormProps {
  customer: Customer;
  onClose: () => void;
  onSuccess: () => void;
}

type ContactFormData = {
  email: string;
  phone: string;
  address: {
    street: string;
    exteriorNumber: string;
    interiorNumber: string;
    neighborhood: string;
    city: string;
    state: string;
    country: string;
  };
};

export const CustomerForm = ({ customer, onClose, onSuccess }: CustomerFormProps) => {
  const { updateCustomer, loading } = useAppStore();
  const { addNotification } = useUI();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ContactFormData>();

  useEffect(() => {
    setValue('email', customer.email ?? '');
    setValue('phone', customer.phone ?? '');
    setValue('address.street', customer.address?.street ?? '');
    setValue('address.exteriorNumber', customer.address?.exteriorNumber ?? '');
    setValue('address.interiorNumber', customer.address?.interiorNumber ?? '');
    setValue('address.neighborhood', customer.address?.neighborhood ?? '');
    setValue('address.city', customer.address?.city ?? '');
    setValue('address.state', customer.address?.state ?? '');
    setValue('address.country', customer.address?.country ?? '');
  }, [customer, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    const request: UpdateCustomerRequest = {
      email: data.email,
      phone: data.phone,
      address: {
        street: data.address.street,
        exteriorNumber: data.address.exteriorNumber,
        interiorNumber: data.address.interiorNumber || undefined,
        neighborhood: data.address.neighborhood,
        city: data.address.city,
        state: data.address.state,
        country: data.address.country,
      },
    };
    try {
      await updateCustomer(customer.id, request);
      addNotification({ type: 'success', title: 'Saved', message: 'Contact information updated.' });
      onSuccess();
    } catch {
      addNotification({ type: 'error', title: 'Update Failed', message: 'Could not save contact information.' });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-[#242424] rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 shrink-0">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Edit Contact Info</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {customer.name}
                <span className="ml-2 font-mono text-xs bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                  {customer.taxId}
                </span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Read-only note */}
          <div className="mx-6 mt-4 px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-700 dark:text-amber-300">
            Name and RFC are read-only — they come from the CFDI XML.
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5 overflow-y-auto">
            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Contact
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' },
                    })}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
                    placeholder="client@example.com"
                  />
                </div>
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone is required' })}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
                    placeholder="+52 555 123 4567"
                  />
                </div>
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> Address
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Street *</label>
                <input
                  type="text"
                  {...register('address.street', { required: 'Street is required' })}
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                  placeholder="Av. Reforma"
                />
                {errors.address?.street && <p className="text-red-600 text-xs mt-1">{errors.address.street.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Ext. Number *
                  </label>
                  <input
                    type="text"
                    {...register('address.exteriorNumber', { required: 'Required' })}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                    placeholder="100"
                  />
                  {errors.address?.exteriorNumber && (
                    <p className="text-red-600 text-xs mt-1">{errors.address.exteriorNumber.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Int. Number
                  </label>
                  <input
                    type="text"
                    {...register('address.interiorNumber')}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                    placeholder="5A"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Neighborhood *
                </label>
                <input
                  type="text"
                  {...register('address.neighborhood', { required: 'Neighborhood is required' })}
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                  placeholder="Centro"
                />
                {errors.address?.neighborhood && (
                  <p className="text-red-600 text-xs mt-1">{errors.address.neighborhood.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City *</label>
                  <input
                    type="text"
                    {...register('address.city', { required: 'City is required' })}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                    placeholder="Ciudad de México"
                  />
                  {errors.address?.city && <p className="text-red-600 text-xs mt-1">{errors.address.city.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State *</label>
                  <input
                    type="text"
                    {...register('address.state', { required: 'State is required' })}
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                    placeholder="CDMX"
                  />
                  {errors.address?.state && <p className="text-red-600 text-xs mt-1">{errors.address.state.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country *</label>
                <input
                  type="text"
                  {...register('address.country', { required: 'Country is required' })}
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010]"
                  placeholder="Mexico"
                />
                {errors.address?.country && (
                  <p className="text-red-600 text-xs mt-1">{errors.address.country.message}</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-[#c41010] text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    Saving…
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
