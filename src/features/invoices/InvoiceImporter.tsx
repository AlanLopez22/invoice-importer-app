import { useState } from 'react';
import { useDropzone, type FileWithPath } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, FileText, X } from 'lucide-react';
import { useAppStore, useUI } from '@/store';

export const InvoiceImport = () => {
  const [customerId, setCustomerId] = useState('');
  const { importInvoice, customers, loading, globalLoading } = useAppStore();
  const { addNotification } = useUI();

  const onDrop = async (acceptedFiles: readonly FileWithPath[]) => {
    const file = acceptedFiles[0];
    if (file) {
      try {
        await importInvoice(file, customerId || undefined);
        addNotification({
            type: 'success',
            title: 'Success',
            message: 'Invoice imported successfully',
        });
        // Reset form
        setCustomerId('');
      } catch {
        addNotification({
            type: 'error',
            title: 'Import Failed',
            message: 'Failed to import invoice',
        });
      }
    }
  };

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'application/xml': ['.xml'],
      'text/xml': ['.xml']
    },
    maxFiles: 1
  });

  const removeFile = () => {
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Import Invoice from XML</h2>
      
      {/* Customer Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Customer (Optional)
        </label>
        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          disabled={loading}
        >
          <option value="">Select a customer</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </div>

      {/* File Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
          {isDragActive ? 'Drop the XML file here' : 'Drag & drop an XML file here'}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">or click to select a file</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Only .xml files are accepted</p>
      </div>

      {/* Selected File Preview */}
      {acceptedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-between"
        >
          <div className="flex items-center">
            <FileText className="h-5 w-5 text-gray-400 dark:text-gray-500 mr-3" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">{acceptedFiles[0].name}</span>
          </div>
          <button
            onClick={removeFile}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </motion.div>
      )}

      {/* Import Button */}
      {acceptedFiles.length > 0 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onDrop(acceptedFiles)}
          disabled={globalLoading}
          className="w-full mt-4 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {globalLoading ? 'Importing...' : 'Import Invoice'}
        </motion.button>
      )}
    </motion.div>
  );
};