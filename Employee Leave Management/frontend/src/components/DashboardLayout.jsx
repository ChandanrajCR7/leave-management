import Sidebar from "./Sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Sidebar />
      <main className="pt-16">
        <div className="max-w-screen-xl mx-auto p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
