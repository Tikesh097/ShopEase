import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import AdminSidebar from './AdminSidebar';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className='min-h-screen flex flex-col md:flex-row relative'>

      {/* Mobile Top Bar */}
      <div className='flex md:hidden p-4 bg-gray-900 text-white z-20 items-center justify-between shadow-md'>
        <div className='flex items-center'>
          <button
            onClick={toggleSidebar}
            className='focus:outline-none hover:text-gray-300 transition-colors'
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          <h1 className='ml-4 text-xl font-medium'>Admin Dashboard</h1>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden'
          onClick={toggleSidebar}
          aria-hidden="true"
          role="button"
          aria-label="Close sidebar overlay"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`bg-gray-900 w-64 min-h-screen text-white transform
          fixed md:relative top-0 left-0 z-20 md:z-0
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          shadow-xl md:shadow-none`}
      >
        <div className="h-full overflow-y-auto scrollbar-thin">
          <AdminSidebar />
        </div>
      </aside>

      {/* Main Content */}
      <main className='flex-grow p-6 md:p-8 overflow-auto mt-16 md:mt-0'>
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
