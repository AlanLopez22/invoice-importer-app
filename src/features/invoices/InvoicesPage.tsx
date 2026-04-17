import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, FileDown, FileX2, Mail, Loader2, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { useAppStore, useUI } from '@/store';
import { InvoiceImport } from './InvoiceImporter';
import type { Invoice, SendInvoiceRequest } from '@/types';

// ── Send Email Modal ──────────────────────────────────────────────────────────

interface SendModalProps {
  invoice: Invoice;
  onClose: () => void;
  onSent: () => void;
}

interface SendFormData {
  recipientEmail: string;
  attachXml: boolean;
  attachPdf: boolean;
}

const SendModal = ({ invoice, onClose, onSent }: SendModalProps) => {
  const { sendInvoice, loading } = useAppStore();
  const { addNotification } = useUI();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SendFormData>({
    defaultValues: {
      recipientEmail: '',
      attachXml: true,
      attachPdf: !!invoice.pdfStorageKey,
    },
  });

  const attachXml = watch('attachXml');
  const attachPdf = watch('attachPdf');

  const onSubmit = async (data: SendFormData) => {
    if (!data.attachXml && !data.attachPdf) return;

    const request: SendInvoiceRequest = {
      recipientEmail: data.recipientEmail,
      attachXml: data.attachXml,
      attachPdf: data.attachPdf,
    };

    try {
      await sendInvoice(invoice.id, request);
      addNotification({ type: 'success', title: 'Email Sent', message: `Invoice sent to ${data.recipientEmail}` });
      onSent();
    } catch {
      addNotification({ type: 'error', title: 'Send Failed', message: 'Could not send the email. Please try again.' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Send Invoice</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 font-mono">
              {invoice.folioFiscal.slice(0, 8)}…
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
            <FileX2 className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Recipient Email *
            </label>
            <input
              type="email"
              {...register('recipientEmail', {
                required: 'Recipient email is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' },
              })}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="client@example.com"
            />
            {errors.recipientEmail && (
              <p className="text-red-600 text-xs mt-1">{errors.recipientEmail.message}</p>
            )}
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Attachments
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" {...register('attachXml')} className="h-4 w-4 rounded text-blue-600" />
              <span className="text-sm text-gray-700 dark:text-gray-300">Attach XML (CFDI)</span>
            </label>
            <label className={`flex items-center gap-3 ${!invoice.pdfStorageKey ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
              <input
                type="checkbox"
                {...register('attachPdf')}
                disabled={!invoice.pdfStorageKey}
                className="h-4 w-4 rounded text-blue-600 disabled:cursor-not-allowed"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Attach PDF
                {!invoice.pdfStorageKey && (
                  <span className="ml-2 text-xs text-amber-600 dark:text-amber-400">(generate PDF first)</span>
                )}
              </span>
            </label>
            {!attachXml && !attachPdf && (
              <p className="text-red-600 text-xs">At least one attachment must be selected.</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || (!attachXml && !attachPdf)}
              className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
              {loading ? 'Sending…' : 'Send Email'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// ── Invoices Page ─────────────────────────────────────────────────────────────

const InvoicesPage = () => {
  const { invoices, loading, loadInvoices, generatePdf, downloadXml, downloadPdf } = useAppStore();
  const { addNotification } = useUI();
  const [sendTarget, setSendTarget] = useState<Invoice | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  const handleGeneratePdf = async (invoice: Invoice) => {
    setActionLoading(`pdf-${invoice.id}`);
    try {
      await generatePdf(invoice.id);
      addNotification({ type: 'success', title: 'PDF Generated', message: `PDF ready for ${invoice.folioFiscal.slice(0, 8)}…` });
    } catch {
      addNotification({ type: 'error', title: 'PDF Failed', message: 'Could not generate the PDF.' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDownloadXml = async (invoice: Invoice) => {
    setActionLoading(`xml-${invoice.id}`);
    try {
      await downloadXml(invoice.id, invoice.folioFiscal);
    } catch {
      addNotification({ type: 'error', title: 'Download Failed', message: 'Could not download the XML.' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDownloadPdf = async (invoice: Invoice) => {
    setActionLoading(`dlpdf-${invoice.id}`);
    try {
      await downloadPdf(invoice.id, invoice.folioFiscal);
    } catch {
      addNotification({ type: 'error', title: 'Download Failed', message: 'Could not download the PDF.' });
    } finally {
      setActionLoading(null);
    }
  };

  const isActing = (key: string) => actionLoading === key;

  return (
    <div className="space-y-6">
      <InvoiceImport />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Invoices</h2>
          <button
            onClick={() => loadInvoices()}
            disabled={loading}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {loading && invoices.length === 0 ? (
          <div className="p-6">
            <TableSkeleton rows={5} />
          </div>
        ) : invoices.length === 0 ? (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <FileText className="mx-auto h-12 w-12 mb-3 opacity-40" />
            <p className="font-medium">No invoices yet</p>
            <p className="text-sm mt-1">Import a CFDI XML to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {['Folio Fiscal', 'Client', 'Issued At', 'Sub-Total', 'Total', 'Type', 'Actions'].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {invoices.map((invoice, index) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    {/* Folio Fiscal */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-400 dark:text-gray-500 shrink-0" />
                        <span className="text-xs font-mono text-gray-700 dark:text-gray-300 truncate max-w-[140px]" title={invoice.folioFiscal}>
                          {invoice.folioFiscal}
                        </span>
                      </div>
                    </td>

                    {/* Client */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm text-gray-900 dark:text-white">{invoice.clientName}</span>
                    </td>

                    {/* Issued At */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {format(new Date(invoice.issuedAt), 'MMM dd, yyyy')}
                    </td>

                    {/* Sub-Total */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {invoice.currency} {invoice.subTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>

                    {/* Total */}
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                      {invoice.currency} {invoice.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>

                    {/* Voucher Type */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                        {invoice.voucherType}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        {/* Generate / Regenerate PDF */}
                        <ActionButton
                          title={invoice.pdfStorageKey ? 'Regenerate PDF' : 'Generate PDF'}
                          loading={isActing(`pdf-${invoice.id}`)}
                          onClick={() => handleGeneratePdf(invoice)}
                          icon={<FileDown className="h-3.5 w-3.5" />}
                          colorClass="text-amber-600 hover:text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                        />

                        {/* Download XML */}
                        <ActionButton
                          title="Download XML"
                          loading={isActing(`xml-${invoice.id}`)}
                          onClick={() => handleDownloadXml(invoice)}
                          icon={<span className="text-[10px] font-bold leading-none">XML</span>}
                          colorClass="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20"
                        />

                        {/* Download PDF — only when PDF exists */}
                        <ActionButton
                          title={invoice.pdfStorageKey ? 'Download PDF' : 'PDF not generated yet'}
                          loading={isActing(`dlpdf-${invoice.id}`)}
                          onClick={() => handleDownloadPdf(invoice)}
                          disabled={!invoice.pdfStorageKey}
                          icon={<span className="text-[10px] font-bold leading-none">PDF</span>}
                          colorClass="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        />

                        {/* Send Email */}
                        <ActionButton
                          title={invoice.pdfStorageKey ? 'Send by Email' : 'Generate PDF before sending'}
                          loading={false}
                          onClick={() => setSendTarget(invoice)}
                          disabled={!invoice.pdfStorageKey}
                          icon={<Mail className="h-3.5 w-3.5" />}
                          colorClass="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {sendTarget && (
          <SendModal
            invoice={sendTarget}
            onClose={() => setSendTarget(null)}
            onSent={() => setSendTarget(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Tiny reusable action button ───────────────────────────────────────────────

interface ActionButtonProps {
  title: string;
  loading: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  colorClass: string;
  disabled?: boolean;
}

const ActionButton = ({ title, loading, onClick, icon, colorClass, disabled }: ActionButtonProps) => (
  <motion.button
    whileHover={!disabled && !loading ? { scale: 1.1 } : {}}
    whileTap={!disabled && !loading ? { scale: 0.9 } : {}}
    onClick={!disabled && !loading ? onClick : undefined}
    disabled={disabled || loading}
    title={title}
    className={`p-1.5 rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${colorClass}`}
  >
    {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : icon}
  </motion.button>
);

export default InvoicesPage;
