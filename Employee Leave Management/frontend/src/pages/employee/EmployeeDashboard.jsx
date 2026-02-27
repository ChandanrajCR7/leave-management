import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../context/AuthContext";
import { getMyLeavesAPI } from "../../services/api";
import {
  FiCalendar,
  FiCheck,
  FiX,
  FiClock,
  FiPlusCircle,
} from "react-icons/fi";

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyLeavesAPI()
      .then(({ data }) => setLeaves(data.leaves))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: leaves.length,
    pending: leaves.filter((l) => l.status === "pending").length,
    approved: leaves.filter((l) => l.status === "approved").length,
    rejected: leaves.filter((l) => l.status === "rejected").length,
  };

  const recentLeaves = leaves.slice(0, 5);

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Good day, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here's your leave overview
        </p>
      </div>

      {/* Leave Balance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Leave Balance
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {["annual", "sick", "casual"].map((type) => (
            <div
              key={type}
              className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
            >
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
                {user?.leaveBalance?.[type] ?? 0}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-1">
                {type} days
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Applied"
          value={stats.total}
          icon={FiCalendar}
          color="blue"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={FiClock}
          color="yellow"
        />
        <StatCard
          title="Approved"
          value={stats.approved}
          icon={FiCheck}
          color="green"
        />
        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={FiX}
          color="red"
        />
      </div>

      {/* Apply CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-6 text-white">
        <h3 className="font-semibold text-lg">Need time off?</h3>
        <p className="text-blue-100 text-sm mt-1 mb-4">
          Apply for a leave request quickly and easily.
        </p>
        <Link
          to="/employee/apply"
          className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-50 transition text-sm"
        >
          <FiPlusCircle size={16} />
          Apply for Leave
        </Link>
      </div>

      {/* Recent Leaves */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-700 dark:text-gray-200">
            Recent Leave Requests
          </h2>
          <Link
            to="/employee/my-leaves"
            className="text-sm text-blue-600 hover:underline"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : recentLeaves.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">
            No leave requests yet
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700">
                  <th className="pb-3 pr-4 font-medium">Type</th>
                  <th className="pb-3 pr-4 font-medium">From</th>
                  <th className="pb-3 pr-4 font-medium">To</th>
                  <th className="pb-3 pr-4 font-medium">Days</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                {recentLeaves.map((leave) => (
                  <tr key={leave._id}>
                    <td className="py-3 pr-4 capitalize font-medium text-gray-700 dark:text-gray-200">
                      {leave.leaveType}
                    </td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">
                      {new Date(leave.startDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">
                      {new Date(leave.endDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 pr-4 text-gray-600 dark:text-gray-400">
                      {leave.numberOfDays}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={leave.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployeeDashboard;
