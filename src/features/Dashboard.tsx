import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  FileText,
  DollarSign,
  FileX2,
  Upload,
  ArrowUp,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAppStore } from "@/store";
import type { Invoice } from "@/types";
import { SkeletonLoader, CardSkeleton } from "@/components/ui";

interface DashboardStats {
  totalCustomers: number;
  totalInvoices: number;
  totalAmount: number;
  withoutPdf: number;
}

export const Dashboard = () => {
  const { customers, loadCustomers, invoices, loadInvoices, addNotification } = useAppStore();

  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 0,
    totalInvoices: 0,
    totalAmount: 0,
    withoutPdf: 0,
  });
  const [recentInvoices, setRecentInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        await Promise.all([loadCustomers(), loadInvoices()]);
      } catch {
        addNotification({
          type: "error",
          title: "Error",
          message: "Failed to load dashboard data",
        });
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadData();
    return () => { isMounted = false; };
  }, [loadCustomers, loadInvoices, addNotification]);

  useEffect(() => {
    if (invoices.length > 0 || customers.length > 0) {
      const totalAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
      const withoutPdf = invoices.filter((inv) => !inv.hasPdf).length;

      setStats({
        totalCustomers: customers.length,
        totalInvoices: invoices.length,
        totalAmount,
        withoutPdf,
      });

      setRecentInvoices(
        [...invoices]
          .sort((a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime())
          .slice(0, 5)
      );
    }
  }, [customers, invoices]);

  const formatCurrency = (amount: number, currency = "MXN") =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency }).format(amount);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Invoice management overview</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
        <div className="bg-white dark:bg-[#242424] rounded-lg shadow-md p-6">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48 mb-6 animate-pulse" />
          <SkeletonLoader />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 p-6"
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Invoice management overview</p>
        </div>
        <div className="flex gap-3">
          <Link to="/invoices">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#c41010] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              Import Invoice
            </motion.button>
          </Link>
          <Link to="/customers">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Users className="h-4 w-4" />
              Clients
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          label="Total Clients"
          value={stats.totalCustomers}
          icon={<Users className="h-6 w-6 text-[#c41010] dark:text-[#e05555]" />}
          iconBg="bg-[#c41010]/15 dark:bg-[#c41010]/20"
          borderColor="border-[#c41010]"
          trend={{ label: "Active", color: "text-green-600 dark:text-green-400", Icon: ArrowUp }}
        />
        <StatCard
          label="Total Invoices"
          value={stats.totalInvoices}
          icon={<FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />}
          iconBg="bg-purple-100 dark:bg-purple-900/30"
          borderColor="border-purple-500"
          trend={{ label: "All time", color: "text-gray-500 dark:text-gray-400" }}
        />
        <StatCard
          label="Total Amount"
          value={formatCurrency(stats.totalAmount)}
          icon={<DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />}
          iconBg="bg-green-100 dark:bg-green-900/30"
          borderColor="border-green-500"
          trend={{ label: "All invoices", color: "text-green-600 dark:text-green-400", Icon: ArrowUp }}
        />
        <StatCard
          label="Without PDF"
          value={stats.withoutPdf}
          icon={<FileX2 className="h-6 w-6 text-amber-600 dark:text-amber-400" />}
          iconBg="bg-amber-100 dark:bg-amber-900/30"
          borderColor="border-amber-500"
          trend={{
            label: stats.withoutPdf > 0 ? "Needs attention" : "All good",
            color: stats.withoutPdf > 0 ? "text-amber-600 dark:text-amber-400" : "text-green-600 dark:text-green-400",
            Icon: stats.withoutPdf > 0 ? AlertCircle : undefined,
          }}
        />
      </motion.div>

      {/* Recent Invoices & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Invoices */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-[#242424] rounded-lg shadow-md p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Invoices</h2>
            <Link to="/invoices" className="text-[#c41010] hover:text-[#a30d0d] font-medium text-sm">
              View all
            </Link>
          </div>

          {recentInvoices.length > 0 ? (
            <div className="space-y-3">
              {recentInvoices.map((invoice, index) => (
                <motion.div
                  key={invoice.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg shrink-0">
                      <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white text-sm truncate">
                        {invoice.clientName}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-mono truncate">
                        {invoice.folioFiscal.slice(0, 18)}…
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                      {formatCurrency(invoice.total, invoice.currency)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(invoice.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4 opacity-40" />
              <p className="text-gray-900 dark:text-white font-medium">No invoices yet</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-4">
                Import a CFDI XML to get started
              </p>
              <Link to="/invoices">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#c41010] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors text-sm"
                >
                  Import Invoice
                </motion.button>
              </Link>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-[#242424] rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <QuickActionLink
              to="/invoices"
              icon={<Upload className="h-6 w-6 text-[#c41010] dark:text-[#e05555]" />}
              iconBg="bg-[#c41010]/15 dark:bg-[#c41010]/20"
              hoverBg="hover:bg-[#c41010]/10 dark:hover:bg-[#c41010]/10 hover:border-[#c41010]/30 dark:hover:border-[#c41010]/50"
              title="Import Invoice"
              subtitle="Upload CFDI 4.0 XML files"
            />
            <QuickActionLink
              to="/customers"
              icon={<Users className="h-6 w-6 text-green-600 dark:text-green-400" />}
              iconBg="bg-green-100 dark:bg-green-900/30"
              hoverBg="hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-800"
              title="Manage Clients"
              subtitle="Update contact information"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// ── Sub-components ─────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconBg: string;
  borderColor: string;
  trend: { label: string; color: string; Icon?: React.ElementType };
}

const StatCard = ({ label, value, icon, iconBg, borderColor, trend }: StatCardProps) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className={`bg-white dark:bg-[#242424] p-6 rounded-lg shadow-md border-l-4 ${borderColor}`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
      </div>
      <div className={`${iconBg} p-3 rounded-full`}>{icon}</div>
    </div>
    <div className={`flex items-center mt-4 text-sm ${trend.color}`}>
      {trend.Icon && <trend.Icon className="h-4 w-4 mr-1" />}
      <span>{trend.label}</span>
    </div>
  </motion.div>
);

interface QuickActionLinkProps {
  to: string;
  icon: React.ReactNode;
  iconBg: string;
  hoverBg: string;
  title: string;
  subtitle: string;
}

const QuickActionLink = ({ to, icon, iconBg, hoverBg, title, subtitle }: QuickActionLinkProps) => (
  <Link to={to}>
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg ${hoverBg} transition-colors group`}
    >
      <div className={`${iconBg} p-3 rounded-lg transition-colors`}>{icon}</div>
      <div>
        <p className="font-medium text-gray-900 dark:text-white text-sm">{title}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
      </div>
    </motion.div>
  </Link>
);
