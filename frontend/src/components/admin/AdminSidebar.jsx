import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { PiUsersThreeFill } from "react-icons/pi";
import { FaBoxOpen } from "react-icons/fa";
import { TbChecklist } from "react-icons/tb";
import { FaStore } from "react-icons/fa";
import { IoLogOutOutline } from "react-icons/io5";

function AdminSidebar() {
  const navigate = useNavigate();
  return (
    <ul className="px-2">
      <Link to="/admin">
        <h2 className="pt-9 pb-6 text-white text-lg font-bold ">
          Admin Dashboard
        </h2>
      </Link>
      <li>
        <NavLink
          to="/admin/users"
          className="flex items-center gap-3 hover:cursor-pointer hover:bg-gray-500 py-3 pl-2 rounded"
        >
          <PiUsersThreeFill className="w-6 h-6 text-white" />
          <span className="text-white">Users</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/admin/products"
          className="flex items-center gap-3 hover:cursor-pointer hover:bg-gray-500 py-3 pl-2 rounded"
        >
          <FaBoxOpen className="w-6 h-6 text-white" />
          <span className="text-white">Products</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/admin/orders"
          className="flex items-center gap-3 hover:cursor-pointer hover:bg-gray-500 py-3 pl-2 rounded"
        >
          <TbChecklist className="w-6 h-6 text-white" />
          <span className="text-white">Orders</span>
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/"
          className="flex items-center gap-3 hover:cursor-pointer hover:bg-gray-500 py-3 pl-2 rounded"
        >
          <FaStore className="w-6 h-6 text-white" />
          <span className="text-white">Shop</span>
        </NavLink>
      </li>

      <button
        className="text-white mt-16 bg-red-500 hover:cursor-pointer rounded py-2 w-full flex items-center justify-center gap-3"
        onClick={() => navigate("/")}
      >
        <IoLogOutOutline className="w-6 h-6 text-white" />
        <span>Logout</span>
      </button>
    </ul>
  );
}

export default AdminSidebar;
