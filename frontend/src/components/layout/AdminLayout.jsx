import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { MdMenu } from "react-icons/md";
import AdminSidebar from "../admin/AdminSidebar";

function AdminLayout() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">

      {/* Sidebar */}
      <aside
        className={`
          bg-gray-600 w-64
          fixed md:static inset-y-0 z-20
          transition-transform duration-300
          ${isSideBarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <AdminSidebar />
      </aside>

      {/* mobile overlay */}
      {isSideBarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={() => setIsSideBarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 min-h-screen overflow-y-auto bg-gray-100">
        <header className="md:hidden bg-gray-600 text-white p-4">
          <button onClick={() => setIsSideBarOpen(true)}>
            <MdMenu className="w-8 h-8" />
          </button>
        </header>

        <Outlet />
      </main>

    </div>
  );
}


export default AdminLayout;
