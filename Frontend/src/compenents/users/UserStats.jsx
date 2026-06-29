import React from "react";
import { FiUsers, FiUserCheck, FiLock, FiShield } from "react-icons/fi";

const StatCard = ({ title, value, icon, iconBg, iconColor }) => {
  return (
    <div
      className="
        rounded
        border
        border-slate-200
        bg-white
        p-2
        transition-all
        duration-300
        hover:border-blue-200
        hover:shadow-md
      ">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</p>

          <h2 className=" text-2xl font-bold text-slate-800 sm:text-3xl">{value}</h2>
        </div>

        <div
          className={`
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded
            ${iconBg}
          `}>
          <span className={`text-xl ${iconColor}`}>{icon}</span>
        </div>
      </div>
    </div>
  );
};

const UserStats = ({ users = [] }) => {
  const totalUsers = users.length;

  const activeUsers = users.filter((user) => user.status === "Active").length;

  const lockedUsers = users.filter((user) => user.status === "Locked").length;

  const adminUsers = users.filter((user) => user.role === "Administrator").length;

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: <FiUsers />,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Users",
      value: activeUsers,
      icon: <FiUserCheck />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Locked Users",
      value: lockedUsers,
      icon: <FiLock />,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Administrators",
      value: adminUsers,
      icon: <FiShield />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div
      className="
        grid
        grid-cols-1
        gap-4

        sm:grid-cols-2

        lg:grid-cols-2

        xl:grid-cols-4
      ">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default UserStats;
