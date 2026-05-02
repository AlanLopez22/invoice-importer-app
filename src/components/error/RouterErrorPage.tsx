import { useRouteError, isRouteErrorResponse, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';

export const RouterErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  let title = 'Something went wrong';
  let message = 'An unexpected error occurred. Please try again.';
  let status: number | null = null;

  if (isRouteErrorResponse(error)) {
    status = error.status;
    switch (error.status) {
      case 404:
        title = 'Page not found';
        message = "The page you're looking for doesn't exist.";
        break;
      case 401:
        title = 'Unauthorized';
        message = 'You must be logged in to access this page.';
        break;
      case 403:
        title = 'Forbidden';
        message = "You don't have permission to access this page.";
        break;
      case 500:
        title = 'Server error';
        message = 'The server encountered an error. Please try again later.';
        break;
      default:
        title = `Error ${error.status}`;
        message = error.statusText || message;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white dark:bg-[#242424] rounded-xl shadow-lg p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full w-16 h-16 mx-auto mb-5 flex items-center justify-center"
        >
          <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
        </motion.div>

        {status && (
          <p className="text-5xl font-black text-gray-200 dark:text-gray-700 mb-2">{status}</p>
        )}

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{message}</p>

        {error instanceof Error && (
          <details className="text-left mb-6">
            <summary className="cursor-pointer text-xs text-gray-400 dark:text-gray-500 mb-2">
              Technical details
            </summary>
            <pre className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 p-3 rounded-lg overflow-x-auto whitespace-pre-wrap">
              {error.message}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}

        <div className="flex gap-3 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </motion.button>

          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#c41010] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

// Inline version for use inside the app shell (within AdminLayout)
export const InlineRouteError = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  const message =
    error instanceof Error
      ? error.message
      : isRouteErrorResponse(error)
      ? `${error.status} — ${error.statusText}`
      : 'An unexpected error occurred.';

  return (
    <div className="flex items-center justify-center min-h-[400px] p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="bg-amber-100 dark:bg-amber-900/30 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <AlertTriangle className="h-8 w-8 text-amber-600 dark:text-amber-400" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Page error
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">{message}</p>

        {error instanceof Error && (
          <details className="text-left mb-5">
            <summary className="cursor-pointer text-xs text-gray-400 dark:text-gray-500 mb-1">
              Details
            </summary>
            <pre className="text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded overflow-x-auto whitespace-pre-wrap">
              {error.message}
            </pre>
          </details>
        )}

        <div className="flex gap-3 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { navigate(0); }}
            className="bg-[#c41010] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#a30d0d] transition-colors flex items-center gap-2 text-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </motion.button>
          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
