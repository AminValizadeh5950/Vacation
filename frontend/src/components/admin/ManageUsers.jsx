import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { MdCancel } from "react-icons/md";

function ManageUsers() {
  const [availableForm, setAvailableForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const handelChangeForm = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // reset the form after submit
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "customer",
    });

    console.log(formData);
  };

  const handelRoleChange = (userId, role) => {
    console.log(userId, role);
  };

  const handelDelete = (userId) => {
    if (window.confirm("Are you sure to delete this user?")) {
      console.log(`user ${userId} deleted.`);
    }
  };

  const users = [
    {
      _id: 112,
      name: "Ali zand",
      email: "example@gmail",
      role: "customer",
    },
    {
      _id: 122,
      name: "Amin valizadeh",
      email: "example@gmail.com",
      role: "admin",
    },
    {
      _id: 888,
      name: "soghra 22",
      email: "soghra@gmail",
      role: "customer",
    },
  ];
  return (
    <div className="max-w-6xl mx-5 mt-10">
      <h2 className="text-2xl py-8 px-4 font-semibold">Users Management</h2>
      <table className="w-full">
        <thead className="bg-gray-200 uppercase text-left text-sm md:text-base lg:text-lg">
          <th className="py-3 pl-2">name</th>
          <th className="py-3 pl-2">email</th>
          <th className="py-3 pl-2">role</th>
          <th className="py-3 pl-2">action</th>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr className="border-b border-gray-300" key={user._id}>
              <td className="pl-2 pb-4 pt-3">{user.name}</td>
              <td className="pl-2 pb-4 pt-3">{user.email}</td>
              <td className="pl-2 pb-4 pt-3">
                <select
                  onChange={(e) => handelRoleChange(user._id, user.role)}
                  value={user.role}
                  className="border border-gray-500 bg-gray-200 rounded-xl px-2.5 py-0.5"
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="pl-2 pb-4 pt-3">
                <button
                  onClick={() => handelDelete(user._id)}
                  className="text-white rounded-xl hover:cursor-pointer bg-red-800 px-3 py-1"
                >
                  delete user
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {availableForm ? (
        <div className="pt-10">
          <form onSubmit={handleSubmit}>
            <label name="name" htmlFor="name" className="block">
              name
            </label>
            <input
              name="name"
              required
              onChange={handelChangeForm}
              value={formData.name}
              type="text"
              className="block w-1/2 py-1 rounded border border-gray-400"
            />
            <label name="email" htmlFor="email" className="block">
              email
            </label>
            <input
              name="email"
              onChange={handelChangeForm}
              value={formData.email}
              type="email"
              className="block w-1/2 py-1 rounded border border-gray-400"
            />
            <label name="password" htmlFor="password" className="block">
              password
            </label>
            <input
              onChange={handelChangeForm}
              value={formData.password}
              name="password"
              type="password"
              className="block w-1/2 py-1 rounded border border-gray-400"
            />
            <label name="role" htmlFor="role" className="block">
              role
            </label>
            <select
              onChange={handelChangeForm}
              value={formData.role}
              name="role"
              className="block w-1/2 py-1 rounded border border-gray-400"
            >
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>

            <button
              type="submit"
              className="text-white mt-8 rounded-full bg-red-700 hover:bg-red-800 w-1/8 py-1 flex items-center justify-center"
            >
              submit
            </button>
          </form>
        </div>
      ) : (
        <></>
      )}
      <div className="mb-10">
        {availableForm ? (
          <button
            onClick={() => {
              setAvailableForm(false);
            }}
            className="flex items-center justify-center text-xl rounded-full bg-gray-600 text-gray-200 gap-2
            hover:bg-gray-800 hover:text-white hover:cursor-pointer w-1/7 py-1.5 mt-9"
          >
            <MdCancel className="w-6 h-6" />
            <span>cancle </span>
          </button>
        ) : (
          <button
            onClick={() => {
              setAvailableForm(true);
            }}
            className="flex items-center rounded-full bg-gray-600 text-gray-200 gap-2
            hover:bg-gray-800 hover:text-white hover:cursor-pointer  px-4 py-2 mt-9"
          >
            <FaPlus />
            <span>add new user</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default ManageUsers;
