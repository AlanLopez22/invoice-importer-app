import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store';

export const SidebarToggle = () => {
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleSidebar}
      className="hidden lg:flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
      title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
    >
      {sidebarOpen ? (
        <>
          <ChevronLeft className="h-4 w-4" />
          <span>Collapse</span>
        </>
      ) : (
        <>
          <ChevronRight className="h-4 w-4" />
          <span>Expand</span>
        </>
      )}
    </motion.button>
  );
};