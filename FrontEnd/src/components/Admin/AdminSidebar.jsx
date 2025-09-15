import React from 'react';
import { FaBoxOpen, FaClipboardList, FaSignOutAlt, FaStore, FaUser, FaTachometerAlt } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import { clearCart } from '../../redux/slices/cartSlice';

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "bg-blue-600 text-white py-3 px-4 rounded-md flex items-center space-x-3 transition-all duration-200"
      : "text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded-md flex items-center space-x-3 transition-all duration-200";

  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-red-400 hover:text-red-600 transition-colors duration-200">
          <Link to="/admin">ShopEase</Link>
        </h1>

        <h2 className="text-xl font-medium my-6 text-center text-gray-300">Admin Dashboard</h2>

        <nav className="flex flex-col space-y-2">
          <NavLink to="/admin" end className={navLinkClass}>
            <FaTachometerAlt className="text-lg" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/users" className={navLinkClass}>
            <FaUser className="text-lg" />
            <span>Users</span>
          </NavLink>

          <NavLink to="/admin/products" className={navLinkClass}>
            <FaBoxOpen className="text-lg" />
            <span>Products</span>
          </NavLink>

          <NavLink to="/admin/orders" className={navLinkClass}>
            <FaClipboardList className="text-lg" />
            <span>Orders</span>
          </NavLink>

          <NavLink to="/" className={navLinkClass}>
            <FaStore className="text-lg" />
            <span>Shop</span>
          </NavLink>
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="border-t border-gray-700 pt-4 mb-4"></div>
        <button
          onClick={handleLogOut}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-md flex items-center justify-center space-x-2 transition-colors duration-200 shadow-md"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
