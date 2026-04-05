import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import "./App.css";

function AppContent() {
  const { state } = useApp();

  const renderPage = () => {
    switch (state.activeTab) {
      case "transactions": return <Transactions />;
      case "insights": return <Insights />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={`app app--${state.theme}`}>
      <Sidebar />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
