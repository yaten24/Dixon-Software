import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUserPlus,
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaSearch,
  FaUserCircle,
  FaChartLine,
} from "react-icons/fa";

import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";

const Employees = () => {
  const employees = [
    {
      id: "EMP001",
      name: "Rajesh Kumar",
      department: "Production",
      shift: "Morning",
      status: "Present",
    },
    {
      id: "EMP002",
      name: "Amit Singh",
      department: "Assembly",
      shift: "Evening",
      status: "Present",
    },
    {
      id: "EMP003",
      name: "Rohit Sharma",
      department: "Quality",
      shift: "Night",
      status: "Absent",
    },
    {
      id: "EMP004",
      name: "Vikas Verma",
      department: "Packaging",
      shift: "Morning",
      status: "Present",
    },
    {
      id: "EMP005",
      name: "Sanjay Kumar",
      department: "Production",
      shift: "Evening",
      status: "Present",
    },
    {
      id: "EMP006",
      name: "Deepak Singh",
      department: "Maintenance",
      shift: "Night",
      status: "Absent",
    },
    {
      id: "EMP007",
      name: "Rahul Verma",
      department: "Quality",
      shift: "Morning",
      status: "Present",
    },
    {
      id: "EMP008",
      name: "Mohit Sharma",
      department: "Assembly",
      shift: "Evening",
      status: "Present",
    },
  ];

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [shift, setShift] = useState("All");

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const searchMatch =
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.id.toLowerCase().includes(search.toLowerCase());

      const deptMatch =
        department === "All" || emp.department === department;

      const shiftMatch =
        shift === "All" || emp.shift === shift;

      return searchMatch && deptMatch && shiftMatch;
    });
  }, [employees, search, department, shift]);

  const total = employees.length;
  const present = employees.filter(
    (e) => e.status === "Present"
  ).length;

  const absent = total - present;

  const attendance = Math.round((present / total) * 100);

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header />

        <div className="p-8 space-y-7">

          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5"
          >
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Employee Management
              </h1>

              <p className="text-gray-500 mt-2">
                Manage employees, attendance and workforce
                efficiently.
              </p>
            </div>

            <button
              className="
              flex
              items-center
              gap-3
              px-6
              py-3
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              text-white
              shadow-lg
              hover:shadow-xl
              hover:scale-105
              duration-300
            "
            >
              <FaUserPlus />

              Add Employee
            </button>
          </motion.div>

          {/* Summary Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* Total */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-md p-6"
            >
              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Total Employees
                  </p>

                  <h2 className="text-4xl font-bold mt-3">
                    {total}
                  </h2>

                  <p className="text-blue-600 mt-2 text-sm font-medium">
                    +8 this month
                  </p>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <FaUsers className="text-blue-600 text-3xl" />
                </div>

              </div>
            </motion.div>

            {/* Present */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-md p-6"
            >
              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Present
                  </p>

                  <h2 className="text-4xl font-bold mt-3 text-green-600">
                    {present}
                  </h2>

                  <p className="text-green-600 mt-2 text-sm font-medium">
                    On Duty
                  </p>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                  <FaUserCheck className="text-green-600 text-3xl" />
                </div>

              </div>
            </motion.div>

            {/* Absent */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-md p-6"
            >
              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Absent
                  </p>

                  <h2 className="text-4xl font-bold mt-3 text-red-600">
                    {absent}
                  </h2>

                  <p className="text-red-600 mt-2 text-sm font-medium">
                    Leave / Absent
                  </p>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
                  <FaUserTimes className="text-red-600 text-3xl" />
                </div>

              </div>
            </motion.div>

            {/* Attendance */}

            <motion.div
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-md p-6"
            >
              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">
                    Attendance
                  </p>

                  <h2 className="text-4xl font-bold mt-3 text-indigo-600">
                    {attendance}%
                  </h2>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center">
                  <FaChartLine className="text-indigo-600 text-3xl" />
                </div>

              </div>

              <div className="mt-5">

                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">

                  <div
                    className="bg-indigo-600 h-3 rounded-full"
                    style={{
                      width: `${attendance}%`,
                    }}
                  />

                </div>

              </div>
            </motion.div>
          </div>

          {/* Search & Filters */}

          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">

              {/* Search */}

              <div className="relative lg:col-span-2">

                <FaSearch className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search by Employee ID or Name..."
                  className="
                    w-full
                    pl-12
                    pr-4
                    py-3
                    rounded-xl
                    border
                    border-gray-200
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

              {/* Department */}

              <select
                value={department}
                onChange={(e) =>
                  setDepartment(e.target.value)
                }
                className="
                px-4
                py-3
                rounded-xl
                border
                border-gray-200
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              >
                <option>All</option>
                <option>Production</option>
                <option>Assembly</option>
                <option>Quality</option>
                <option>Packaging</option>
                <option>Maintenance</option>
              </select>

              {/* Shift */}

              <select
                value={shift}
                onChange={(e) =>
                  setShift(e.target.value)
                }
                className="
                px-4
                py-3
                rounded-xl
                border
                border-gray-200
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              >
                <option>All</option>
                <option>Morning</option>
                <option>Evening</option>
                <option>Night</option>
              </select>

            </div>
          </div>
                    {/* Employee Table */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden"
          >
            {/* Table Header */}

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between px-6 py-5 border-b border-gray-100">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Employee List
                </h2>

                <p className="text-gray-500 mt-1">
                  Total {filteredEmployees.length} Employees
                </p>

              </div>

              <div className="mt-4 lg:mt-0">

                <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
                  Live Workforce
                </span>

              </div>

            </div>

            {/* Table */}

            <div className="overflow-x-auto">

              <table className="min-w-full">

                <thead className="bg-gray-50 sticky top-0 z-10">

                  <tr>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Employee
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Department
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Shift
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Status
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredEmployees.map((employee, index) => (

                    <motion.tr
                      key={employee.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.05,
                      }}
                      className="
                        border-b
                        border-gray-100
                        hover:bg-blue-50
                        transition-all
                        duration-300
                      "
                    >

                      {/* Employee */}

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-4">

                          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">

                            <FaUserCircle className="text-3xl text-blue-600" />

                          </div>

                          <div>

                            <h3 className="font-semibold text-gray-800">
                              {employee.name}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                              {employee.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* Department */}

                      <td className="px-6 py-5">

                        <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">

                          {employee.department}

                        </span>

                      </td>

                      {/* Shift */}

                      <td className="px-6 py-5">

                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold
                          ${
                            employee.shift === "Morning"
                              ? "bg-yellow-100 text-yellow-700"
                              : employee.shift === "Evening"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-gray-200 text-gray-700"
                          }
                        `}
                        >
                          {employee.shift}
                        </span>

                      </td>

                      {/* Status */}

                      <td className="px-6 py-5">

                        <span
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
                          ${
                            employee.status === "Present"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        `}
                        >

                          <span className="w-2 h-2 rounded-full bg-current"></span>

                          {employee.status}

                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-6 py-5">

                        <div className="flex justify-center gap-3">

                          <button
                            className="
                            px-4
                            py-2
                            rounded-lg
                            bg-blue-100
                            text-blue-600
                            hover:bg-blue-600
                            hover:text-white
                            transition-all
                          "
                          >
                            View
                          </button>

                          <button
                            className="
                            px-4
                            py-2
                            rounded-lg
                            bg-green-100
                            text-green-600
                            hover:bg-green-600
                            hover:text-white
                            transition-all
                          "
                          >
                            Edit
                          </button>

                          <button
                            className="
                            px-4
                            py-2
                            rounded-lg
                            bg-red-100
                            text-red-600
                            hover:bg-red-600
                            hover:text-white
                            transition-all
                          "
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </motion.tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Footer */}

            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 px-6 py-5 border-t border-gray-100 bg-gray-50">

              <p className="text-gray-600 text-sm">
                Showing
                <span className="font-semibold">
                  {" "}
                  {filteredEmployees.length}
                </span>{" "}
                Employees
              </p>

              <div className="flex items-center gap-2">

                <button className="w-10 h-10 rounded-lg border hover:bg-blue-600 hover:text-white transition">
                  1
                </button>

                <button className="w-10 h-10 rounded-lg border hover:bg-blue-600 hover:text-white transition">
                  2
                </button>

                <button className="w-10 h-10 rounded-lg border hover:bg-blue-600 hover:text-white transition">
                  3
                </button>

                <button className="px-4 h-10 rounded-lg border hover:bg-blue-600 hover:text-white transition">
                  Next
                </button>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </div>

  );

};

export default Employees;