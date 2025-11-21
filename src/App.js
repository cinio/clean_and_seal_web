import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import StudentsPage from "./pages/StudentsPage";
import CaseManagement from "./components/CaseManagement";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">

        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 bg-white shadow-md p-5">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Clean and Seal</h2>
          <nav className="space-y-4">
            <NavLink
              to="/students"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold block"
                  : "text-gray-700 hover:text-blue-500 block"
              }
            >
              Students
            </NavLink>
            <NavLink
              to="/case-management"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold block"
                  : "text-gray-700 hover:text-blue-500 block"
              }
            >
              Case Management
            </NavLink>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 p-6 overflow-auto">
          <Routes>
            <Route path="/" element={<StudentsPage />} />
            <Route path="/students/*" element={<StudentsPage />} />
            <Route path="/case-management" element={<CaseManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
