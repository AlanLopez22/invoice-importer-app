import { useState } from 'react';
import { useDropzone, type FileWithPath } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useAppStore, useUI } from '@/store';
import { isAxiosError } from 'axios';
import { parseErrorMessage } from '@/services';

type FileStatus = 'pending' | 'importing' | 'success' | 'duplicate' | 'error';

interface FileEntry {
  file: FileWithPath;
  status: FileStatus;
  errorMessage?: string;
}

const statusIcon = {
  pending: <FileText className="h-5 w-5 text-gray-400 dark:text-gray-500" />,
  importing: <Loader2 className="h-5 w-5 text-[#c41010] animate-spin" />,
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
  duplicate: <AlertCircle className="h-5 w-5 text-yellow-500" />,
  error: <AlertCircle className="h-5 w-5 text-red-500" />,
};

const statusLabel: Record<FileStatus, string> = {
  pending: '',
  importing: 'Importing…',
  success: 'Imported',
  duplicate: 'Duplicate',
  error: 'Failed',
};

const statusColor: Record<FileStatus, string> = {
  pending: '',
  importing: 'text-[#c41010]',
  success: 'text-green-600 dark:text-green-400',
  duplicate: 'text-yellow-600 dark:text-yellow-400',
  error: 'text-red-600 dark:text-red-400',
};

export const InvoiceImport = () => {
  const [entries, setEntries] = useState<FileEntry[]>([]);
  const [importing, setImporting] = useState(false);
  const { importInvoice } = useAppStore();
  const { addNotification } = useUI();

  const setStatus = (index: number, status: FileStatus, errorMessage?: string) =>
    setEntries((prev) => prev.map((e, i) => (i === index ? { ...e, status, errorMessage } : e)));

  const onDrop = (acceptedFiles: readonly FileWithPath[]) => {
    if (!acceptedFiles.length) return;
    setEntries((prev) => {
      const existing = new Set(prev.map((e) => e.file.name));
      const newEntries = acceptedFiles
        .filter((f) => !existing.has(f.name))
        .map((file) => ({ file, status: 'pending' as FileStatus }));
      return [...prev, ...newEntries];
    });
  };

  const removeEntry = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEntries((prev) => prev.filter((_, i) => i !== index));
  };

  const handleImport = async () => {
    const pending = entries.filter((e) => e.status === 'pending');
    if (!pending.length) return;

    setImporting(true);
    let succeeded = 0;
    let duplicates = 0;
    let failed = 0;

    for (let i = 0; i < entries.length; i++) {
      if (entries[i].status !== 'pending') continue;

      setStatus(i, 'importing');
      try {
        await importInvoice(entries[i].file);
        setStatus(i, 'success');
        succeeded++;
      } catch (error) {
        const message = parseErrorMessage(error);
        if (isAxiosError(error) && error.response?.status === 409) {
          setStatus(i, 'duplicate', message);
          duplicates++;
        } else {
          setStatus(i, 'error', message);
          failed++;
        }
      }
    }

    setImporting(false);

    if (succeeded > 0) {
      addNotification({
        type: 'success',
        title: succeeded === 1 ? 'Invoice Imported' : `${succeeded} Invoices Imported`,
        message: succeeded === 1
          ? 'The CFDI XML was imported successfully.'
          : `${succeeded} CFDI XML files were imported successfully.`,
      });
    }
    if (duplicates > 0) {
      addNotification({
        type: 'warning',
        title: duplicates === 1 ? 'Already Imported' : `${duplicates} Duplicates Skipped`,
        message: duplicates === 1
          ? 'This invoice was already imported.'
          : `${duplicates} invoices were already in the system.`,
      });
    }
    if (failed > 0) {
      addNotification({
        type: 'error',
        title: failed === 1 ? 'Import Failed' : `${failed} Imports Failed`,
        message: failed === 1
          ? 'Could not import the invoice. Verify it is a valid CFDI 4.0 XML.'
          : `${failed} files could not be imported. Verify they are valid CFDI 4.0 XML.`,
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/xml': ['.xml'],
      'text/xml': ['.xml'],
    },
    disabled: importing,
  });

  const hasPending = entries.some((e) => e.status === 'pending');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-[#242424] p-6 rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Import Invoices from XML
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Upload one or more CFDI 4.0 XML files. Clients will be auto-created or updated by RFC.
      </p>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          importing
            ? 'opacity-50 cursor-not-allowed border-gray-300 dark:border-gray-600'
            : isDragActive
            ? 'border-[#c41010] bg-[#c41010]/10 dark:bg-[#c41010]/10 cursor-copy'
            : 'border-gray-300 dark:border-gray-600 hover:border-[#c41010] dark:hover:border-[#c41010] cursor-pointer'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-1">
          {isDragActive ? 'Drop the XML files here' : 'Drag & drop CFDI XML files here'}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">or click to select files</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Only .xml files are accepted</p>
      </div>

      <AnimatePresence initial={false}>
        {entries.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 space-y-2"
          >
            {entries.map((entry, i) => (
              <motion.li
                key={entry.file.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {statusIcon[entry.status]}
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-gray-900 dark:text-white truncate block">
                      {entry.file.name}
                    </span>
                    {entry.errorMessage && (
                      <span className={`text-xs ${statusColor[entry.status]} block truncate`}>
                        {entry.errorMessage}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {entry.status !== 'pending' && (
                    <span className={`text-xs font-medium ${statusColor[entry.status]}`}>
                      {statusLabel[entry.status]}
                    </span>
                  )}
                  {!importing && entry.status !== 'importing' && (
                    <button
                      onClick={(e) => removeEntry(i, e)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      title="Remove"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {hasPending && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleImport}
          disabled={importing}
          className="w-full mt-4 bg-[#c41010] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#a30d0d] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {importing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Importing…
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              {entries.filter((e) => e.status === 'pending').length === 1
                ? 'Import Invoice'
                : `Import ${entries.filter((e) => e.status === 'pending').length} Invoices`}
            </>
          )}
        </motion.button>
      )}
    </motion.div>
  );
};
