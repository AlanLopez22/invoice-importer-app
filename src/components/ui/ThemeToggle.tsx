import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useAppStore } from '@/store';

interface ThemeToggleProps {
  collapsed?: boolean;
}

export const ThemeToggle = ({ collapsed = false }: ThemeToggleProps) => {
  const { theme, toggleTheme } = useAppStore();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 w-full ${collapsed ? 'justify-center' : ''}`}
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'light' ? (
          <Moon className="h-4 w-4 shrink-0" />
        ) : (
          <Sun className="h-4 w-4 shrink-0" />
        )}
      </motion.div>
      {!collapsed && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs font-medium whitespace-nowrap"
        >
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </motion.span>
      )}
    </motion.button>
  );
};
