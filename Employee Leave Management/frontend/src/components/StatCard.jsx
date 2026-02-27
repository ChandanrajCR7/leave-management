const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-600 border-blue-200",
    green: "bg-green-50 text-green-600 border-green-200",
    yellow: "bg-yellow-50 text-yellow-600 border-yellow-200",
    red: "bg-red-50 text-red-600 border-red-200",
    purple: "bg-purple-50 text-purple-600 border-purple-200",
  };

  return (
    <div
      className={`rounded-xl border p-5 flex items-center gap-4 dark:bg-gray-800 dark:border-gray-700 ${colorMap[color] || colorMap.blue}`}
    >
      <div className="p-3 rounded-full bg-white dark:bg-gray-700 shadow-sm">
        <Icon size={22} className={`text-${color}-600`} />
      </div>
      <div>
        <p className="text-sm font-medium opacity-70 dark:text-gray-300">
          {title}
        </p>
        <p className="text-2xl font-bold dark:text-white">{value}</p>
        {subtitle && (
          <p className="text-xs opacity-60 dark:text-gray-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
