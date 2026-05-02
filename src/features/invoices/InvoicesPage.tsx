import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, FileX2, Mail, Loader2, RefreshCw, SlidersHorizontal, X, ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { TableSkeleton } from '@/components/ui/TableSkeleton';
import { useAppStore, useUI } from '@/store';
import { InvoiceImport } from './InvoiceImporter';
import type { Customer, Invoice, SendInvoiceRequest } from '@/types';
import type { InvoiceFilters } from '@/services/invoices-service';
import { customerService } from '@/services/customers-service';

// ── Constants ─────────────────────────────────────────────────────────────────

const VOUCHER_TYPES = ['Income', 'Expense', 'Transfer', 'Payroll', 'Payment'] as const;
const CFDI_VERSIONS = ['3.2', '3.3', '4.0'] as const;

// ── Filter Panel ──────────────────────────────────────────────────────────────

interface FilterPanelProps {
  filters: InvoiceFilters;
  customers: Customer[];
  onChange: (filters: InvoiceFilters) => void;
  onClear: () => void;
}

const FilterPanel = ({ filters, customers, onChange, onClear }: FilterPanelProps) => {
  const activeCount = Object.values(filters).filter(Boolean).length;

  const set = (patch: Partial<InvoiceFilters>) => onChange({ ...filters, ...patch });

  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">

        {/* Customer */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Customer</label>
          <select
            value={filters.clientId ?? ''}
            onChange={(e) => set({ clientId: e.target.value || undefined })}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
          >
            <option value="">All customers</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Folio Fiscal */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Folio Fiscal (UUID)</label>
          <input
            type="text"
            value={filters.folioFiscal ?? ''}
            onChange={(e) => set({ folioFiscal: e.target.value || undefined })}
            placeholder="xxxxxxxx-xxxx-…"
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010] font-mono"
          />
        </div>

        {/* Voucher Type */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Type</label>
          <select
            value={filters.voucherType ?? ''}
            onChange={(e) => set({ voucherType: e.target.value || undefined })}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
          >
            <option value="">All types</option>
            {VOUCHER_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* CFDI Version */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">CFDI Version</label>
          <select
            value={filters.cfdiVersion ?? ''}
            onChange={(e) => set({ cfdiVersion: e.target.value || undefined })}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
          >
            <option value="">All versions</option>
            {CFDI_VERSIONS.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* Issued From */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Issued From</label>
          <input
            type="date"
            value={filters.from ?? ''}
            onChange={(e) => set({ from: e.target.value || undefined })}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
          />
        </div>

        {/* Issued To */}
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Issued To</label>
          <input
            type="date"
            value={filters.to ?? ''}
            onChange={(e) => set({ to: e.target.value || undefined })}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
          />
        </div>
      </div>

      {activeCount > 0 && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {activeCount} filter{activeCount > 1 ? 's' : ''} active
          </span>
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:underline"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

// ── Sort Header ───────────────────────────────────────────────────────────────

interface SortHeaderProps {
  label: string;
  field: string;
  currentSortBy: string;
  currentSortDesc: boolean;
  onSort: (field: string, desc: boolean) => void;
  className?: string;
}

const SortHeader = ({ label, field, currentSortBy, currentSortDesc, onSort, className }: SortHeaderProps) => {
  const isActive = currentSortBy === field;

  const handleClick = () => {
    if (isActive) {
      onSort(field, !currentSortDesc);
    } else {
      onSort(field, false);
    }
  };

  return (
    <th
      className={`px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer select-none hover:text-gray-700 dark:hover:text-gray-200 group ${className ?? ''}`}
      onClick={handleClick}
    >
      <span className="flex items-center gap-1">
        {label}
        <span className={`transition-colors ${isActive ? 'text-[#c41010]' : 'text-gray-300 dark:text-gray-600 group-hover:text-gray-400 dark:group-hover:text-gray-500'}`}>
          {isActive
            ? (currentSortDesc ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />)
            : <ChevronsUpDown className="h-3.5 w-3.5" />}
        </span>
      </span>
    </th>
  );
};

// ── Pagination ────────────────────────────────────────────────────────────────

interface PaginationProps {
  page: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ page, pageSize, totalCount, onPageChange }: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const from = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalCount);

  const getPageNumbers = (): (number | '…')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | '…')[] = [1];
    if (page > 3) pages.push('…');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push('…');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {totalCount === 0 ? 'No results' : (
          <>Showing <span className="font-medium text-gray-700 dark:text-gray-300">{from}–{to}</span> of <span className="font-medium text-gray-700 dark:text-gray-300">{totalCount.toLocaleString()}</span> invoices</>
        )}
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {getPageNumbers().map((p, i) =>
            p === '…' ? (
              <span key={`ellipsis-${i}`} className="px-2 text-gray-400 text-sm">…</span>
            ) : (
              <button
                key={p}
                onClick={() => onPageChange(p as number)}
                className={`min-w-[2rem] h-8 px-2 rounded-md text-sm font-medium transition-colors ${
                  p === page
                    ? 'bg-[#c41010] text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {p}
              </button>
            )
          )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            className="p-1.5 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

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
      recipientEmail: invoice.clientEmail ?? '',
      attachXml: true,
      attachPdf: invoice.hasPdf,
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
        className="bg-white dark:bg-[#242424] rounded-xl shadow-2xl w-full max-w-md"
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
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#c41010] focus:border-[#c41010]"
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
              <input type="checkbox" {...register('attachXml')} className="h-4 w-4 rounded text-[#c41010]" />
              <span className="text-sm text-gray-700 dark:text-gray-300">Attach XML (CFDI)</span>
            </label>
            <label className={`flex items-center gap-3 ${!invoice.hasPdf ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
              <input
                type="checkbox"
                {...register('attachPdf')}
                disabled={!invoice.hasPdf}
                className="h-4 w-4 rounded text-[#c41010] disabled:cursor-not-allowed"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Attach PDF
                {!invoice.hasPdf && (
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
              className="flex-1 bg-[#c41010] text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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

const EMPTY_FILTERS: InvoiceFilters = {};

const InvoicesPage = () => {
  const {
    invoices, loading, totalCount, page, pageSize, sortBy, sortDesc,
    loadInvoices, setPage, setSort, generatePdf, downloadXml, downloadPdf,
  } = useAppStore();
  const { addNotification } = useUI();
  const [sendTarget, setSendTarget] = useState<Invoice | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<InvoiceFilters>(EMPTY_FILTERS);
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    customerService.getCustomers().then(setCustomers).catch(() => {});
  }, []);

  const applyFilters = useCallback((f: InvoiceFilters) => {
    setFilters(f);
    loadInvoices({ ...f, page: 1, pageSize });
  }, [loadInvoices, pageSize]);

  useEffect(() => {
    loadInvoices({ page: 1, pageSize });
  }, [loadInvoices]);  // eslint-disable-line react-hooks/exhaustive-deps

  const handleSort = useCallback((field: string, desc: boolean) => {
    setSort(field, desc);
  }, [setSort]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, [setPage]);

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
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const sortHeaderProps = { currentSortBy: sortBy, currentSortDesc: sortDesc, onSort: handleSort };

  return (
    <div className="space-y-6">
      <InvoiceImport />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-[#242424] rounded-lg shadow-md overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Invoices</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                showFilters || activeFilterCount > 0
                  ? 'bg-[#c41010]/10 text-[#a30d0d] dark:bg-[#c41010]/20 dark:text-[#e05555]'
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              title="Toggle filters"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex items-center justify-center h-4 w-4 rounded-full bg-[#c41010] text-white text-[10px] font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <button
              onClick={() => loadInvoices({ ...filters, page, pageSize, orderBy: sortBy ? (sortDesc ? `-${sortBy}` : sortBy) : undefined })}
              disabled={loading}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ overflow: 'hidden' }}
            >
              <FilterPanel
                filters={filters}
                customers={customers}
                onChange={applyFilters}
                onClear={() => applyFilters(EMPTY_FILTERS)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        {loading && invoices.length === 0 ? (
          <div className="p-6">
            <TableSkeleton rows={5} />
          </div>
        ) : invoices.length === 0 ? (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <FileText className="mx-auto h-12 w-12 mb-3 opacity-40" />
            <p className="font-medium">
              {activeFilterCount > 0 ? 'No invoices match the current filters' : 'No invoices yet'}
            </p>
            <p className="text-sm mt-1">
              {activeFilterCount > 0 ? 'Try adjusting or clearing the filters.' : 'Import a CFDI XML to get started.'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Folio Fiscal
                    </th>
                    <SortHeader label="Client" field="ClientName" {...sortHeaderProps} />
                    <SortHeader label="Issued At" field="IssuedAt" {...sortHeaderProps} />
                    <SortHeader label="Sub-Total" field="SubTotal" {...sortHeaderProps} className="text-right" />
                    <SortHeader label="Total" field="Total" {...sortHeaderProps} className="text-right" />
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-[#242424] divide-y divide-gray-200 dark:divide-gray-700">
                  {invoices.map((invoice, index) => (
                    <motion.tr
                      key={invoice.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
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
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 text-right">
                        {invoice.currency} {invoice.subTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>

                      {/* Total */}
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white text-right">
                        {invoice.currency} {invoice.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>

                      {/* Voucher Type */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-[#c41010]/15 text-[#7a0a0a] dark:bg-[#c41010]/20 dark:text-[#e05555]">
                          {invoice.voucherType}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <ActionButton
                            title={invoice.hasPdf ? 'Regenerate PDF' : 'Generate PDF'}
                            loading={isActing(`pdf-${invoice.id}`)}
                            onClick={() => handleGeneratePdf(invoice)}
                            icon={<FileText className="h-3.5 w-3.5" />}
                            colorClass="text-amber-600 hover:text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                          />
                          <ActionButton
                            title="Download XML"
                            loading={isActing(`xml-${invoice.id}`)}
                            onClick={() => handleDownloadXml(invoice)}
                            icon={<span className="text-[10px] font-bold leading-none">XML</span>}
                            colorClass="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20"
                          />
                          <ActionButton
                            title={invoice.hasPdf ? 'Download PDF' : 'PDF not generated yet'}
                            loading={isActing(`dlpdf-${invoice.id}`)}
                            onClick={() => handleDownloadPdf(invoice)}
                            disabled={!invoice.hasPdf}
                            icon={<span className="text-[10px] font-bold leading-none">PDF</span>}
                            colorClass="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          />
                          <ActionButton
                            title={invoice.hasPdf ? 'Send by Email' : 'Generate PDF before sending'}
                            loading={false}
                            onClick={() => setSendTarget(invoice)}
                            disabled={!invoice.hasPdf}
                            icon={<Mail className="h-3.5 w-3.5" />}
                            colorClass="text-[#c41010] hover:text-[#a30d0d] hover:bg-[#c41010]/10 dark:hover:bg-[#c41010]/10"
                          />
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              page={page}
              pageSize={pageSize}
              totalCount={totalCount}
              onPageChange={handlePageChange}
            />
          </>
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
