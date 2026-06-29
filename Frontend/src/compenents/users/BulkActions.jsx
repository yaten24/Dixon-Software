import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiTrash2, FiLock, FiUnlock, FiDownload, FiX } from "react-icons/fi";

const BulkActions = ({ selectedUsers = [], onDelete, onLock, onUnlock, onExport, onClearSelection }) => {
  return (
    <AnimatePresence>
      {selectedUsers.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.25 }} className="rounded border border-blue-200 bg-blue-50 p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Left */}

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded bg-blue-600 text-lg font-semibold text-white">{selectedUsers.length}</div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {selectedUsers.length} User
                  {selectedUsers.length > 1 ? "s" : ""} Selected
                </h3>

                <p className="text-xs text-slate-500">Choose an action for selected users.</p>
              </div>
            </div>

            {/* Right */}

            <div className="flex flex-wrap gap-2">
              <button onClick={onLock} className="flex items-center gap-2 rounded bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-600">
                <FiLock size={15} />
                Lock
              </button>

              <button onClick={onUnlock} className="flex items-center gap-2 rounded bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700">
                <FiUnlock size={15} />
                Unlock
              </button>

              <button onClick={onExport} className="flex items-center gap-2 rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
                <FiDownload size={15} />
                Export
              </button>

              <button onClick={onDelete} className="flex items-center gap-2 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700">
                <FiTrash2 size={15} />
                Delete
              </button>

              <button onClick={onClearSelection} className="flex items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
                <FiX size={15} />
                Clear
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BulkActions;
