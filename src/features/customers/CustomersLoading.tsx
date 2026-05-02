import { CardSkeleton } from '@/components/ui/CardSkeleton';

export const CustomersLoading = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Customers</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your customer information</p>
        </div>
        <div className="w-32 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
      </div>
      
      <div className="bg-white dark:bg-[#242424] rounded-lg shadow-md p-6">
        <div className="w-64 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg mb-6 animate-pulse"></div>
        <div className="space-y-4">
          {[...Array(6)].map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};