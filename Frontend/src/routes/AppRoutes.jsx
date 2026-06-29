import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Machines from "../pages/Machines";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Attendance from "../pages/Attendance";
import Reports from "../pages/Reports";
import MachineAssignment from "../pages/AsignMachine";
import ProductionEntry from "../user/productionEntry";
import AdvProductionEntry from "../user/advProductionEnrty";
import ProductionPlanning from "../user/ProductionPlanning";
import Hall1Dashboard from "../pages/Hall1Dashboard";
import AdminLogin from "../auth/AdminLogin";
import MouldChangeDashboard from "../pages/MouldChangeDashboard";
import AllRejectionReasons from "../pages/AllRejectionReasons";
import LossTimeDashboard from "../pages/LossTimeDashboard";
import Users from "../pages/Users";
import Login from "../pages/UserLogin";
import UserHome from "../pages/UserHome";
import UserDashboard from "../pages/UserDashboard";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/machines" element={<Machines />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/machine-assignment" element={<MachineAssignment />} />
      <Route path="/production-entry" element={<ProductionEntry />} />
      <Route path="/user/production/entry" element={<AdvProductionEntry />} />
      <Route path="/production-planning" element={<ProductionPlanning />} />
      <Route path="/hall-1" element={<Hall1Dashboard />} />
      <Route path="/mould-change" element={<MouldChangeDashboard />} />
      <Route path="/rejection" element={<AllRejectionReasons />} />
      <Route path="/loss-time" element={<LossTimeDashboard />} />
      <Route path="/users" element={<Users />} />
      <Route path="/user/login" element={<Login />} />
      <Route path="/user/home" element={<UserHome />} />


      <Route path="/user/dashboard" element={<UserDashboard />} />



      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
