import React from "react";
import { HiOutlineBuildingOffice2, HiOutlineServer, HiOutlineShieldCheck } from "react-icons/hi2";

const DashboardFooter = () => {
  return (
    <footer className="mt-6 rounded border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 xl:grid-cols-3">
        {/* Company */}

        <div>
          <div className="flex items-center gap-3">
            <img src="/Dixon_Technologies_Logo.png" alt="Dixon Technologies" className="h-10 object-contain" />

            <div>
              <h3 className="font-semibold text-slate-800">Dixon Technologies</h3>

              <p className="text-xs text-slate-500">Production Management System</p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-600">Production Dashboard provides real-time monitoring of production, target achievement, rejection analysis and hall-wise manufacturing performance.</p>
        </div>

        {/* Dashboard Modules */}

        <div>
          <div className="mb-3 flex items-center gap-2">
            <HiOutlineBuildingOffice2 size={18} className="text-blue-600" />

            <h3 className="font-semibold text-slate-800">Dashboard Modules</h3>
          </div>

          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Production Overview</li>

            <li>• KPI Monitoring</li>

            <li>• Target vs Actual</li>

            <li>• Rejection Analysis</li>

            <li>• Shift Summary</li>

            <li>• Production Reports</li>
          </ul>
        </div>

        {/* System Status */}

        <div>
          <div className="mb-3 flex items-center gap-2">
            <HiOutlineServer size={18} className="text-green-600" />

            <h3 className="font-semibold text-slate-800">System Status</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Version</span>

              <span className="font-semibold text-slate-700">v1.0.0</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Server</span>

              <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">Online</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Database</span>

              <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">Connected</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Security</span>

              <div className="flex items-center gap-1 text-green-600">
                <HiOutlineShieldCheck size={16} />

                <span className="text-sm font-medium">Secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t border-slate-200 px-5 py-4">
        <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Dixon Technologies (India) Limited. All Rights Reserved.</p>

          <p>Production Management Dashboard • Internal Factory Portal</p>
        </div>
      </div>
    </footer>
  );
};

export default DashboardFooter;
