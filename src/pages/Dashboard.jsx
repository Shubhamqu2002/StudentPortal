import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardShell from "../components/dashboard/DashboardShell";

import NotesTab from "../components/dashboard/tabs/NotesTab";
import LecturesTab from "../components/dashboard/tabs/LecturesTab";
import ExamsTab from "../components/dashboard/tabs/ExamsTab";
import FeesTab from "../components/dashboard/tabs/FeesTab";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("notes");

  const tabs = useMemo(
    () => [
      { key: "notes", label: "Notes", icon: "📝" },
      { key: "lectures", label: "Lectures", icon: "🎥" },
      { key: "exams", label: "Exams", icon: "🧾" },
      { key: "fees", label: "Fees", icon: "💳" },
    ],
    []
  );

  const logout = () => {
    localStorage.removeItem("student_auth");
    navigate("/login");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "notes":
        return <NotesTab />;
      case "lectures":
        return <LecturesTab />;
      case "exams":
        return <ExamsTab />;
      case "fees":
        return <FeesTab />;
      default:
        return <NotesTab />;
    }
  };

  return (
    <DashboardShell
      logoText="StudentPortal"
      user={{ name: "Student", email: "student@gmail.com" }}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={logout}
    >
      {renderContent()}
    </DashboardShell>
  );
}