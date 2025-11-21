import React from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import ReferralForm from "../components/ReferralForm";

function StudentsPage() {
    const tabs = [
        { name: "Medical History", path: "medical-history" },
        { name: "Program Participations", path: "program-participations" },
        { name: "Appointments", path: "appointments" },
        { name: "Chart", path: "chart" },
        { name: "Perio Chart", path: "perio-chart" },
        { name: "Treatment History", path: "treatment-history" },
        { name: "Patient Details History", path: "patient-details-history" },
        { name: "Communications", path: "communication" },
        { name: "Guardians", path: "guardians" },
        { name: "Attachments", path: "attachments" },
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Students</h1>

            {/* HORIZONTAL SCROLLABLE TAB MENU */}
            <div className="flex overflow-x-auto border-b mb-6 space-x-4 pb-2">
                {tabs.map((tab) => (
                    <NavLink
                        key={tab.path}
                        to={`/${tab.path === "communication" ? "students/communication" : `students/${tab.path}`}`}
                        className={({ isActive }) =>
                            isActive
                                ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 whitespace-nowrap"
                                : "text-gray-700 hover:text-blue-500 pb-1 whitespace-nowrap"
                        }
                    >
                        {tab.name}
                    </NavLink>

                ))}
            </div>

            {/* TAB CONTENT */}
            <div>
                <Routes>
                    <Route path="medical-history" element={<div>Medical History Content</div>} />
                    <Route path="program-participations" element={<div>Program Participations</div>} />
                    <Route path="appointments" element={<div>Appointments Content</div>} />
                    <Route path="chart" element={<div>Chart Content</div>} />
                    <Route path="perio-chart" element={<div>Perio Chart Content</div>} />
                    <Route path="treatment-history" element={<div>Treatment History</div>} />
                    <Route path="patient-details-history" element={<div>Patient Details History</div>} />
                    <Route path="communication" element={<ReferralForm />} />
                    <Route path="guardians" element={<div>Guardians Info</div>} />
                    <Route path="attachments" element={<div>Attachments List</div>} />

                    <Route path="/" element={<div>Select a tab to view details.</div>} />
                </Routes>
            </div>
        </div>
    );
}

export default StudentsPage;
