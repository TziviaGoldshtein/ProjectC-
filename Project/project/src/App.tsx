import React from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Enter_Page from "./components/Enter_Page/Enter_Page";
import Home_Page from "./components/Home_Page/Home_Page";
import Log_In from "./components/Log_In/Log_In";
import Rating_Page from "./components/Rating_Page/Rating_Page";
import About_Page from "./components/About_Page/About_Page";
import Recommendations_Page from "./components/Recommendations_Page/Recommendations_Page";
import Contact_Page from "./components/Contact_Page/Contact_Page";
import Projects_Page from "./components/Projects_Page/Projects_Page";
import Admin_Dashboard from "./components/Admin_Dashboard/Admin_Dashboard";
import Admin_Jobs from "./components/Admin_Jobs/Admin_Jobs";
import Admin_Workers from "./components/Admin_Workers/Admin_Workers";
import Admin_Account from "./components/Admin_Account/Admin_Account";
import Worker_Dashboard from "./components/Worker_Dashboard/Worker_Dashboard";
import Worker_Jobs from "./components/Worker_Jobs/Worker_Jobs";
import Worker_Account from "./components/Worker_Account/Worker_Account";

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();
  return isAdmin ? <>{children}</> : <Navigate to="/Log_In" replace />;
}

function WorkerRoute({ children }: { children: React.ReactNode }) {
  const { isWorker } = useAuth();
  return isWorker ? <>{children}</> : <Navigate to="/Log_In" replace />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Enter_Page />} />
          <Route path="/Home_Page" element={<Home_Page />} />
          <Route path="/Log_In" element={<Log_In />} />
          <Route path="/Rating_Page" element={<Rating_Page />} />
          <Route path="/About_Page" element={<About_Page />} />
          <Route path="/Recommendations_Page" element={<Recommendations_Page />} />
          <Route path="/Contact_Page" element={<Contact_Page />} />
          <Route path="/Projects_Page" element={<Projects_Page />} />

          <Route path="/admin" element={<AdminRoute><Admin_Dashboard /></AdminRoute>} />
          <Route path="/admin/jobs" element={<AdminRoute><Admin_Jobs /></AdminRoute>} />
          <Route path="/admin/workers" element={<AdminRoute><Admin_Workers /></AdminRoute>} />
          <Route path="/admin/account" element={<AdminRoute><Admin_Account /></AdminRoute>} />

          <Route path="/worker" element={<WorkerRoute><Worker_Dashboard /></WorkerRoute>} />
          <Route path="/worker/jobs" element={<WorkerRoute><Worker_Jobs /></WorkerRoute>} />
          <Route path="/worker/account" element={<WorkerRoute><Worker_Account /></WorkerRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
