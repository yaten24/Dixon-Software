import React, { useEffect, useState } from "react";
import { FiSave, FiX } from "react-icons/fi";

const initialState = {
  employeeId: "",
  name: "",
  username: "",
  email: "",
  phone: "",
  password: "",
  role: "Operator",
  department: "",
  status: "Active",
  permissions: {
    level1: false,
    level2: false,
    level3: false,
  },
};

const roles = ["Supervisor", "Engineer", "Sr. Engineer", "Assistant Manager", "Deputy Manager", "Manager", "Assistant General Manager", "Deputy General Manager", "General Manager", "Sr. General Manager", "Assistant Vice President", "Vice President", "Sr. Vice President", "President"];

const departments = ["Moulding", "ToolRoom", "Maintenance", "Human Resource", "Stores", "Assembly", "IE", "PPC", "Quality", "R&D", "NPD", "Account", "Purchase", "IT", "SAP", "Marketing", "Other"];

const UserModal = ({ isOpen, onClose, onSave, editUser = null }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editUser) setForm(editUser);
    else setForm(initialState);
  }, [editUser]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const setPermission = (level) => {
    setForm((prev) => ({
      ...prev,
      permissions: {
        level1: level === 1,
        level2: level === 2,
        level3: level === 3,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = { ...form };

    if (editUser && !data.password.trim()) {
      delete data.password;
    }

    onSave(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-4xl rounded bg-white shadow-xl">
        {/* Header */}

        <div className="flex items-center justify-between px-5 py-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">{editUser ? "Edit User" : "Create User"}</h2>

            <p className="text-xs text-slate-500">Manage software users</p>
          </div>

          <button onClick={onClose} className="rounded cursor-pointer p-2 hover:bg-slate-100">
            <FiX size={20} />
          </button>
        </div>

        {/* Body */}

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-5">
          {/* Basic */}

          <h3 className="mb-2 text-base font-semibold">Basic Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Employee ID" name="employeeId" value={form.employeeId} onChange={handleChange} />

            <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />

            <Input label="Username" name="username" value={form.username} onChange={handleChange} />

            <Input label="Password" name="password" type="password" value={form.password} onChange={handleChange} placeholder={editUser ? "Leave blank to keep current password" : "Enter password"} />

            <Select label="Role" name="role" value={form.role} onChange={handleChange} options={roles} />
          </div>

          {/* Contact */}

          <h3 className="mt-6 mb-3 text-base font-semibold">Contact Information</h3>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} />

            <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
          </div>

          {/* Work */}

          <h3 className="mt-6 mb-3 text-base font-semibold">Work Information</h3>

          <div className="grid grid-cols-2 gap-4">
            <Select label="Department" name="department" value={form.department} onChange={handleChange} options={departments} />

            <Select label="Status" name="status" value={form.status} onChange={handleChange} options={["Active", "Inactive", "Locked"]} />
          </div>
          {/* Permission Level */}

          <h3 className="mt-6 mb-3 text-base font-semibold">Permission Level</h3>

          <div className="rounded border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-10">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.permissions.level1} onChange={() => setPermission(1)} className="h-5 w-5 accent-blue-600" />

                <span className="text-sm font-medium">Level 1</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.permissions.level2} onChange={() => setPermission(2)} className="h-5 w-5 accent-amber-500" />

                <span className="text-sm font-medium">Level 2</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.permissions.level3} onChange={() => setPermission(3)} className="h-5 w-5 accent-red-600" />

                <span className="text-sm font-medium">Level 3</span>
              </label>
            </div>

            <p className="mt-3 text-xs text-slate-500">Select only one permission level.</p>
          </div>

          {/* Footer */}

          <div className="mt-6 flex justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="rounded border border-slate-300 cursor-pointer px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Cancel
            </button>

            <button type="submit" className="flex items-center gap-2 rounded bg-blue-600 cursor-pointer px-5 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <FiSave size={16} />
              {editUser ? "Update User" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
const Input = ({ label, name, value, onChange, type = "text" }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>

    <input type={type} name={name} value={value} onChange={onChange} className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500" />
  </div>
);

const Select = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>

    <select name={name} value={value} onChange={onChange} className="w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500">
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

export default UserModal;
