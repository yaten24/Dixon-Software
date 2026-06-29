import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaIndustry,
  FaPlayCircle,
  FaPauseCircle,
  FaTools,
} from "react-icons/fa";

import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";
import machinesData from "../data/machinesData";

const Machines = () => {
  const [selectedHall, setSelectedHall] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const halls = [
    "All",
    "C-8",
    "Hall01",
    "Hall02",
    "Hall03",
    "Hall04",
  ];

  const filteredMachines = machinesData.filter((machine) => {
    const hallMatch =
      selectedHall === "All"
        ? true
        : machine.hall === selectedHall;

    const searchMatch =
      machine.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      machine.id
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return hallMatch && searchMatch;
  });

  const runningMachines = filteredMachines.filter(
    (m) => m.status === "Running"
  ).length;

  const idleMachines = filteredMachines.filter(
    (m) => m.status === "Idle"
  ).length;

  const maintenanceMachines = filteredMachines.filter(
    (m) => m.status === "Maintenance"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <div className="p-6 space-y-6">

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="
            bg-gradient-to-r
            from-blue-700
            via-blue-600
            to-cyan-500
            text-white
            p-8
            shadow-lg
            "
          >
            <h1 className="text-4xl font-bold">
              Machine Management
            </h1>

            <p className="mt-3 text-blue-100">
              Dixon Dehradun Plant Production Monitoring System
            </p>
          </motion.div>

          {/* Hall Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 p-6 shadow-sm"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-800">
                Production Halls
              </h2>

              <span className="text-sm text-gray-500">
                Selected : {selectedHall}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {halls.map((hall) => (
                <button
                  key={hall}
                  onClick={() => setSelectedHall(hall)}
                  className={`
                    px-5 py-3
                    font-medium
                    transition-all
                    duration-300
                    shadow-sm
                    ${
                      selectedHall === hall
                        ? "bg-blue-600 text-white scale-105"
                        : "bg-gray-100 hover:bg-blue-50 hover:text-blue-600"
                    }
                  `}
                >
                  {hall}
                </button>
              ))}
            </div>
          </motion.div>

          {/* KPI Cards */}
          <div className="grid md:grid-cols-4 gap-5">

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Total Machines
                  </p>

                  <h2 className="text-4xl font-bold text-blue-600 mt-2">
                    {filteredMachines.length}
                  </h2>
                </div>

                <FaIndustry className="text-4xl text-blue-600" />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Running
                  </p>

                  <h2 className="text-4xl font-bold text-green-600 mt-2">
                    {runningMachines}
                  </h2>
                </div>

                <FaPlayCircle className="text-4xl text-green-600" />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Idle
                  </p>

                  <h2 className="text-4xl font-bold text-red-600 mt-2">
                    {idleMachines}
                  </h2>
                </div>

                <FaPauseCircle className="text-4xl text-red-600" />
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">
                    Maintenance
                  </p>

                  <h2 className="text-4xl font-bold text-yellow-600 mt-2">
                    {maintenanceMachines}
                  </h2>
                </div>

                <FaTools className="text-4xl text-yellow-600" />
              </div>
            </motion.div>

          </div>
                    {/* Search Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border border-gray-200 p-5 shadow-sm"
          >
            <div className="relative">
              <FaSearch className="absolute left-5 top-5 text-blue-500 text-lg" />

              <input
                type="text"
                placeholder="Search Machine Name or Machine ID..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className="
                  w-full
                  pl-14
                  py-4
                  border
                  border-gray-200
                  outline-none
                  focus:border-blue-500
                  text-gray-700
                "
              />
            </div>
          </motion.div>

          {/* Hall Summary */}
          <div className="grid md:grid-cols-5 gap-4">

            <div className="bg-white border border-gray-200 p-4 shadow-sm">
              <p className="text-sm text-gray-500">
                C-8
              </p>

              <h3 className="text-3xl font-bold text-blue-600 mt-2">
                {
                  machinesData.filter(
                    (m) => m.hall === "C-8"
                  ).length
                }
              </h3>
            </div>

            <div className="bg-white border border-gray-200 p-4 shadow-sm">
              <p className="text-sm text-gray-500">
                Hall01
              </p>

              <h3 className="text-3xl font-bold text-green-600 mt-2">
                {
                  machinesData.filter(
                    (m) => m.hall === "Hall01"
                  ).length
                }
              </h3>
            </div>

            <div className="bg-white border border-gray-200 p-4 shadow-sm">
              <p className="text-sm text-gray-500">
                Hall02
              </p>

              <h3 className="text-3xl font-bold text-purple-600 mt-2">
                {
                  machinesData.filter(
                    (m) => m.hall === "Hall02"
                  ).length
                }
              </h3>
            </div>

            <div className="bg-white border border-gray-200 p-4 shadow-sm">
              <p className="text-sm text-gray-500">
                Hall03
              </p>

              <h3 className="text-3xl font-bold text-orange-600 mt-2">
                {
                  machinesData.filter(
                    (m) => m.hall === "Hall03"
                  ).length
                }
              </h3>
            </div>

            <div className="bg-white border border-gray-200 p-4 shadow-sm">
              <p className="text-sm text-gray-500">
                Hall04
              </p>

              <h3 className="text-3xl font-bold text-red-600 mt-2">
                {
                  machinesData.filter(
                    (m) => m.hall === "Hall04"
                  ).length
                }
              </h3>
            </div>

          </div>

          {/* Machine Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              bg-white
              border
              border-gray-200
              shadow-sm
              overflow-hidden
            "
          >
            <div className="p-5 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Machine List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Showing {filteredMachines.length} Machines
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-900 text-white sticky top-0">
                  <tr>
                    <th className="p-4 text-left">
                      Machine ID
                    </th>

                    <th className="p-4 text-left">
                      Machine Name
                    </th>

                    <th className="p-4 text-left">
                      Hall
                    </th>

                    <th className="p-4 text-left">
                      Operator
                    </th>

                    <th className="p-4 text-left">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {filteredMachines.length > 0 ? (
                    filteredMachines.map(
                      (machine, index) => (
                        <motion.tr
                          key={machine.id}
                          initial={{
                            opacity: 0,
                            y: 10,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            delay:
                              index * 0.02,
                          }}
                          className="
                            border-t
                            hover:bg-blue-50
                            transition-all
                            duration-300
                          "
                        >
                          <td className="p-4 font-semibold text-gray-700">
                            {machine.id}
                          </td>

                          <td className="p-4">
                            {machine.name}
                          </td>

                          <td className="p-4">
                            {machine.hall}
                          </td>

                          <td className="p-4">
                            {machine.operator ||
                              "-"}
                          </td>

                          <td className="p-4">
                            <span
                              className={`
                              px-3
                              py-2
                              text-sm
                              font-medium
                              
                              ${
                                machine.status ===
                                "Running"
                                  ? "bg-green-100 text-green-700"
                                  : machine.status ===
                                    "Idle"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }
                              `}
                            >
                              {machine.status}
                            </span>
                          </td>
                        </motion.tr>
                      )
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="
                          text-center
                          py-12
                          text-gray-500
                        "
                      >
                        No Machines Found
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Machines;