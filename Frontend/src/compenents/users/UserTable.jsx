import React from "react";
import { FiEye, FiEdit2, FiTrash2, FiLock, FiUnlock, FiChevronUp, FiChevronDown, FiMail, FiPhone } from "react-icons/fi";

import StatusBadge from "./StatusBadge";
import RoleBadge from "./RoleBadge";

const UserTable = ({ users = [], selectedUsers = [], setSelectedUsers, sortField, sortDirection, onSort, onView, onEdit, onDelete, onToggleStatus }) => {
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(users.map((user) => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelect = (id) => {
    if (selectedUsers.includes(id)) {
      setSelectedUsers(selectedUsers.filter((item) => item !== id));
    } else {
      setSelectedUsers([...selectedUsers, id]);
    }
  };

  return (
    <div className="overflow-hidden rounded border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          {/* Header */}

          <thead className="sticky top-0 z-10 bg-slate-100">
            <tr className="border-b border-slate-200">
              <th className="px-4 py-3">
                <input type="checkbox" checked={users.length > 0 && selectedUsers.length === users.length} onChange={handleSelectAll} className="h-4 w-4 accent-blue-600" />
              </th>

              <SortableHeader title="Employee ID" field="employeeId" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Name" field="name" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Username" field="username" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Email" field="email" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Mobile" field="phone" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Role" field="role" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Department" field="department" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Status" field="status" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <SortableHeader title="Last Login" field="lastLogin" sortField={sortField} sortDirection={sortDirection} onSort={onSort} />

              <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>

          {/* Body */}

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-slate-200 odd:bg-white even:bg-slate-50 hover:bg-blue-50 transition-colors">
                <td className="px-4 py-3">
                  <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => handleSelect(user.id)} className="h-4 w-4 accent-blue-600" />
                </td>

                <td className="px-4 py-3 font-medium text-slate-700">{user.employeeId}</td>

                <td className="px-4 py-3">
                  <div>
                    <p className="font-semibold text-slate-800">{user.name}</p>
                  </div>
                </td>

                <td className="px-4 py-3">{user.username}</td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FiMail size={14} className="text-slate-400" />
                    <span>{user.email}</span>
                  </div>
                </td>
                {/* Mobile */}

                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FiPhone size={14} className="text-slate-400" />

                    <span>{user.phone}</span>
                  </div>
                </td>

                {/* Role */}

                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>

                {/* Department */}

                <td className="px-4 py-3 text-slate-700">{user.department}</td>

                {/* Status */}

                <td className="px-4 py-3">
                  <StatusBadge status={user.status} />
                </td>

                {/* Last Login */}

                <td className="px-4 py-3 text-slate-500">{user.lastLogin}</td>

                {/* Actions */}

                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-1">
                    <button onClick={() => onView(user)} className="rounded p-2 text-slate-600 transition hover:bg-slate-100" title="View">
                      <FiEye size={17} />
                    </button>

                    <button onClick={() => onEdit(user)} className="rounded p-2 text-blue-600 transition hover:bg-blue-100" title="Edit">
                      <FiEdit2 size={17} />
                    </button>

                    <button onClick={() => onToggleStatus(user)} className={`rounded p-2 transition ${user.status === "Locked" ? "text-green-600 hover:bg-green-100" : "text-amber-600 hover:bg-amber-100"}`} title={user.status === "Locked" ? "Unlock" : "Lock"}>
                      {user.status === "Locked" ? <FiUnlock size={17} /> : <FiLock size={17} />}
                    </button>

                    <button onClick={() => onDelete(user)} className="rounded p-2 text-red-600 transition hover:bg-red-100" title="Delete">
                      <FiTrash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
const SortableHeader = ({ title, field, sortField, sortDirection, onSort }) => {
  const active = sortField === field;

  return (
    <th onClick={() => onSort(field)} className="cursor-pointer select-none px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-200">
      <div className="flex items-center gap-2">
        <span>{title}</span>

        {active ? (
          sortDirection === "asc" ? (
            <FiChevronUp size={15} className="text-blue-600" />
          ) : (
            <FiChevronDown size={15} className="text-blue-600" />
          )
        ) : (
          <div className="flex flex-col opacity-30">
            <FiChevronUp size={11} />
            <FiChevronDown size={11} className="-mt-1" />
          </div>
        )}
      </div>
    </th>
  );
};

export default UserTable;
