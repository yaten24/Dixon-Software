import React from "react";
import { FiPlus, FiRefreshCw, FiSearch } from "react-icons/fi";

const UserFilters = ({ search, setSearch, role, setRole, department, setDepartment, status, setStatus, roles = [], departments = [], statuses = [], onCreateUser, onClearFilters }) => {
  return (
    <div className="rounded border border-slate-200 bg-white p-4">
      {/* Top */}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}

        <div className="w-full lg:max-w-sm">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">Search User</label>

          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

            <input type="text" placeholder="Search by name, username..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-10 w-full rounded border border-slate-300 pl-10 pr-3 text-sm outline-none focus:border-blue-500" />
          </div>
        </div>

        {/* Buttons */}

        <div className="flex w-full gap-2 sm:w-auto lg:self-end">
          <button onClick={onClearFilters} className="flex flex-1 items-center justify-center gap-2 rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:flex-none">
            <FiRefreshCw size={15} />
            Clear
          </button>

          <button onClick={onCreateUser} className="flex flex-1 items-center justify-center gap-2 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 sm:flex-none">
            <FiPlus size={16} />
            Create User
          </button>
        </div>
      </div>

      {/* Filters */}

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {/* Role */}

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">Role</label>

          <select value={role} onChange={(e) => setRole(e.target.value)} className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500">
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Department */}

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">Department</label>

          <select value={department} onChange={(e) => setDepartment(e.target.value)} className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500">
            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">Status</label>

          <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 w-full rounded border border-slate-300 px-3 text-sm outline-none focus:border-blue-500">
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default UserFilters;
