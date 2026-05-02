import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Menu, 
  X, 
  LogOut,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { useAuth0 } from '@auth0/auth0-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const { sidebarOpen, toggleSidebar, user, logout } = useAppStore();
  
  const { logout: auth0Logout } = useAuth0();

  const navigationItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/customers', label: 'Customers', icon: Users },
    { path: '/invoices', label: 'Invoices', icon: FileText },
  ];

  const handleLogout = () => {
    logout();
    auth0Logout({ 
      logoutParams: { 
        returnTo: window.location.origin 
      } 
    });
  };

  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 256 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed left-0 top-0 h-full bg-[#f8f8f8] dark:bg-linear-to-b dark:from-[#141414] dark:to-[#0a0a0a] border-r border-gray-200 dark:border-transparent shadow-sm dark:shadow-2xl z-40 hidden lg:flex flex-col overflow-hidden"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-200 dark:border-slate-700/50">
          <div className="bg-[#c41010] p-2 rounded-xl shrink-0 shadow-lg shadow-[#c41010]/20">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">InvoiceApp</h1>
                <p className="text-xs text-gray-400 dark:text-slate-400">Management System</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActivePath(item.path);
            
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-[#c41010]/15 text-[#c41010]'
                      : 'text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-800 dark:hover:text-slate-200'
                  }`}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#c41010] rounded-r-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-[#c41010]' : 'text-gray-500 dark:text-slate-400'}`} />
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -5 }}
                        transition={{ duration: 0.15 }}
                        className="font-medium text-sm whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="border-t border-gray-200 dark:border-slate-700/50 px-3 py-4 space-y-2">
          <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${sidebarOpen ? '' : 'justify-center'}`}>
            <div className="bg-gray-200 dark:bg-slate-700 p-2 rounded-full shrink-0">
              <User className="h-4 w-4 text-gray-600 dark:text-slate-300" />
            </div>
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -5 }}
                  transition={{ duration: 0.15 }}
                  className="flex-1 min-w-0 overflow-hidden"
                >
                  <p className="text-sm font-medium text-gray-800 dark:text-slate-200 truncate">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-slate-500 truncate">
                    {user?.email}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <motion.button
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogout}
            className={`flex items-center gap-3 w-full px-3 py-2.5 text-gray-500 dark:text-slate-400 hover:bg-red-500/10 hover:text-red-500 dark:hover:text-red-400 rounded-xl transition-all duration-200 ${sidebarOpen ? '' : 'justify-center'}`}
            title={!sidebarOpen ? 'Logout' : undefined}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -5 }}
                  transition={{ duration: 0.15 }}
                  className="font-medium text-sm whitespace-nowrap"
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Theme Toggle */}
        <div className="px-3 pb-1">
          <ThemeToggle collapsed={!sidebarOpen} />
        </div>

        {/* Collapse Toggle */}
        <div className="border-t border-gray-200 dark:border-slate-700/50 px-3 py-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleSidebar}
            className={`flex items-center gap-2 w-full px-3 py-2 text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-700/50 hover:text-gray-600 dark:hover:text-slate-300 rounded-xl transition-all duration-200 ${sidebarOpen ? '' : 'justify-center'}`}
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarOpen ? (
              <>
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-medium whitespace-nowrap"
                >
                  Collapse
                </motion.span>
              </>
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0" />
            )}
          </motion.button>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 bg-[#141414] shadow-lg lg:hidden z-30"
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleMobileMenu}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu className="h-5 w-5 text-slate-300" />
            </button>
            
            <div className="flex items-center gap-2">
              <div className="bg-[#c41010] p-1.5 rounded-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-lg font-bold text-white">InvoiceApp</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-slate-300 hidden sm:block">
              {user?.name}
            </p>
            <div className="bg-slate-700 p-2 rounded-full">
              <User className="h-4 w-4 text-slate-300" />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={toggleMobileMenu}
            />
            
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 h-full w-72 bg-[#f8f8f8] dark:bg-linear-to-b dark:from-[#141414] dark:to-[#0a0a0a] border-r border-gray-200 dark:border-transparent shadow-sm dark:shadow-2xl z-50 lg:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-5 py-5 border-b border-gray-200 dark:border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#c41010] p-2 rounded-xl shadow-lg shadow-[#c41010]/20">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900 dark:text-white">InvoiceApp</h1>
                      <p className="text-xs text-gray-400 dark:text-slate-400">Management System</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleMobileMenu}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-400 dark:text-slate-400" />
                  </button>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = isActivePath(item.path);
                    
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={toggleMobileMenu}
                      >
                        <motion.div
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.97 }}
                          className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 relative ${
                            isActive
                              ? 'bg-[#c41010]/15 text-[#c41010]'
                              : 'text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-800 dark:hover:text-slate-200'
                          }`}
                        >
                          {isActive && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#c41010] rounded-r-full" />
                          )}
                          <Icon className={`h-5 w-5 ${isActive ? 'text-[#c41010]' : ''}`} />
                          <span className="font-medium text-sm">{item.label}</span>
                        </motion.div>
                      </Link>
                    );
                  })}
                </nav>

                <div className="px-3 py-4 border-t border-gray-200 dark:border-slate-700/50">
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <div className="bg-gray-200 dark:bg-slate-700 p-2 rounded-full">
                      <User className="h-4 w-4 text-gray-600 dark:text-slate-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 dark:text-slate-200 truncate">{user?.name}</p>
                      <p className="text-xs text-gray-400 dark:text-slate-500 truncate">{user?.email}</p>
                    </div>
                  </div>
                  <ThemeToggle />
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 text-gray-500 dark:text-slate-400 hover:bg-red-500/10 hover:text-red-500 dark:hover:text-red-400 rounded-xl transition-all duration-200"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium text-sm">Logout</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};