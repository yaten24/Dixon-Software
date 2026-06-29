import { useMemo, useState } from "react";

import { usersData } from "../data/usersData";

import { searchUsers, filterUsers, paginateUsers, sortUsers, getTotalPages, getRoles, getDepartments, getHalls, getStatuses, exportCSV } from "../config/userHelpers";
import UserStats from "../compenents/users/UserStats";
import UserFilters from "../compenents/users/UserFilters";
import BulkActions from "../compenents/users/BulkActions";
import UserTable from "../compenents/users/UserTable";
import Pagination from "../compenents/users/Pagination";
import UserModal from "../compenents/users/UserModal";
import UserDrawer from "../compenents/users/UserDrawer";
import DeleteModal from "../compenents/users/DeleteModal";
import Sidebar from "../compenents/dashboard/Sidebar";
import Header from "../compenents/dashboard/Header";

const Users = () => {
  // ===========================
  // Main Data
  // ===========================

  const [users, setUsers] = useState(usersData);

  // ===========================
  // Search & Filters
  // ===========================

  const [search, setSearch] = useState("");

  const [role, setRole] = useState("All");

  const [department, setDepartment] = useState("All");

  const [hall, setHall] = useState("All");

  const [status, setStatus] = useState("All");

  // ===========================
  // Sorting
  // ===========================

  const [sortField, setSortField] = useState("name");

  const [sortDirection, setSortDirection] = useState("asc");

  // ===========================
  // Pagination
  // ===========================

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  // ===========================
  // Selection
  // ===========================

  const [selectedUsers, setSelectedUsers] = useState([]);

  // ===========================
  // Modals
  // ===========================

  const [openModal, setOpenModal] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  // ===========================
  // Selected User
  // ===========================

  const [selectedUser, setSelectedUser] = useState(null);

  const [editUser, setEditUser] = useState(null);

  // ===========================
  // Dropdown Options
  // ===========================

  const roles = getRoles(users);

  const departments = getDepartments(users);

  const halls = getHalls(users);

  const statuses = getStatuses();

  // ===========================
  // Search
  // ===========================

  const searchedUsers = useMemo(() => {
    return searchUsers(users, search);
  }, [users, search]);

  // ===========================
  // Filters
  // ===========================

  const filteredUsers = useMemo(() => {
    return filterUsers(searchedUsers, role, department, hall, status);
  }, [searchedUsers, role, department, hall, status]);

  // ===========================
  // Sorting
  // ===========================

  const sortedUsers = useMemo(() => {
    return sortUsers(filteredUsers, sortField, sortDirection);
  }, [filteredUsers, sortField, sortDirection]);

  // ===========================
  // Pagination
  // ===========================

  const paginatedUsers = useMemo(() => {
    return paginateUsers(sortedUsers, currentPage, itemsPerPage);
  }, [sortedUsers, currentPage]);

  const totalPages = getTotalPages(sortedUsers, itemsPerPage);
  // ===========================
  // Sorting
  // ===========================

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // ===========================
  // Clear Filters
  // ===========================

  const clearFilters = () => {
    setSearch("");
    setRole("All");
    setDepartment("All");
    setHall("All");
    setStatus("All");
    setCurrentPage(1);
  };

  // ===========================
  // View User
  // ===========================

  const handleView = (user) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  };

  // ===========================
  // Create User
  // ===========================

  const handleCreate = () => {
    setEditUser(null);
    setOpenModal(true);
  };

  // ===========================
  // Edit User
  // ===========================

  const handleEdit = (user) => {
    setEditUser(user);
    setOpenModal(true);
  };

  // ===========================
  // Save User
  // ===========================

  const handleSaveUser = (formData) => {
    if (editUser) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editUser.id
            ? {
                ...formData,
                id: editUser.id,
              }
            : user
        )
      );
    } else {
      const newUser = {
        ...formData,
        id: Date.now(),
        lastLogin: "-",
        createdAt: new Date().toLocaleDateString(),
      };

      setUsers((prev) => [newUser, ...prev]);
    }

    setOpenModal(false);
    setEditUser(null);
  };

  // ===========================
  // Delete User
  // ===========================

  const handleDelete = (user) => {
    setSelectedUser(user);
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    setUsers((prev) => prev.filter((user) => user.id !== selectedUser.id));

    setDeleteOpen(false);
    setSelectedUser(null);
  };

  // ===========================
  // Lock / Unlock
  // ===========================

  const handleToggleStatus = (user) => {
    setUsers((prev) =>
      prev.map((item) => {
        if (item.id !== user.id) return item;

        return {
          ...item,
          status: item.status === "Locked" ? "Active" : "Locked",
        };
      })
    );
  };

  // ===========================
  // Bulk Delete
  // ===========================

  const handleBulkDelete = () => {
    setUsers((prev) => prev.filter((user) => !selectedUsers.includes(user.id)));

    setSelectedUsers([]);
  };

  // ===========================
  // Bulk Lock
  // ===========================

  const handleBulkLock = () => {
    setUsers((prev) =>
      prev.map((user) =>
        selectedUsers.includes(user.id)
          ? {
              ...user,
              status: "Locked",
            }
          : user
      )
    );
  };

  // ===========================
  // Bulk Unlock
  // ===========================

  const handleBulkUnlock = () => {
    setUsers((prev) =>
      prev.map((user) =>
        selectedUsers.includes(user.id)
          ? {
              ...user,
              status: "Active",
            }
          : user
      )
    );
  };

  // ===========================
  // Export CSV
  // ===========================

  const handleExportCSV = () => {
    const data = selectedUsers.length > 0 ? users.filter((user) => selectedUsers.includes(user.id)) : users;

    exportCSV(data);
  };
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-2">
          {/* Page Header */}
          <div className="mb-2 rounded bg-white px-6 py-2">
            <div className="flex flex-col items-center justify-center text-center">
              <h1 className="text-3xl font-bold text-slate-800">User Management</h1>

              <p className="mt-2 max-w-2xl text-sm text-slate-500">Manage software users, roles, permissions and access control from a single centralized dashboard.</p>
            </div>
          </div>

          {/* Statistics */}
          <UserStats users={users} />

          {/* Filters */}
          <div className="mt-2">
            <UserFilters search={search} setSearch={setSearch} role={role} setRole={setRole} department={department} setDepartment={setDepartment} hall={hall} setHall={setHall} status={status} setStatus={setStatus} roles={roles} departments={departments} halls={halls} statuses={statuses} onCreateUser={handleCreate} onClearFilters={clearFilters} />
          </div>

          {/* Bulk Actions */}
          <div className="mt-2">
            <BulkActions selectedUsers={selectedUsers} onDelete={handleBulkDelete} onLock={handleBulkLock} onUnlock={handleBulkUnlock} onExport={handleExportCSV} onClearSelection={() => setSelectedUsers([])} />
          </div>

          {/* User Table */}
          <div className="mt-2">
            <UserTable users={paginatedUsers} selectedUsers={selectedUsers} setSelectedUsers={setSelectedUsers} sortField={sortField} sortDirection={sortDirection} onSort={handleSort} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} onToggleStatus={handleToggleStatus} />
          </div>

          {/* Pagination */}
          <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={sortedUsers.length} itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} />
        </main>
      </div>

      {/* Modals */}

      <UserModal
        isOpen={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditUser(null);
        }}
        onSave={handleSaveUser}
        editUser={editUser}
      />

      <UserDrawer
        isOpen={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        onEdit={(user) => {
          setDrawerOpen(false);
          setEditUser(user);
          setOpenModal(true);
        }}
        onToggleStatus={handleToggleStatus}
      />

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedUser(null);
        }}
        onConfirm={confirmDelete}
        user={selectedUser}
      />
    </div>
  );
};

export default Users;
