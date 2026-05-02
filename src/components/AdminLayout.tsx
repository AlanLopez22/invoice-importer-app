import { Outlet } from "react-router-dom";
import { Navigation } from "./layout/Navigation";
import { NotificationToast } from "./ui/NotificationToast";
import { useAppStore } from "@/store";

const AdminLayout: React.FC = () => {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1A1A1A] transition-colors duration-300">
      <Navigation />
      <main
        className={`transition-all duration-300 ease-in-out min-h-screen ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-[72px]'
        } pt-14 lg:pt-0`}
      >
        <div className="p-6 overflow-auto">
          <Outlet />
        </div>
      </main>
      <NotificationToast />
    </div>
  );
};

export default AdminLayout;