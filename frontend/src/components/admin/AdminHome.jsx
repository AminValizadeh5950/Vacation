import React from "react";
import { Link } from "react-router-dom";

function AdminHome() {
  const orders = [
    {
      _id: 12345,
      user: {
        name: "John Doi",
      },
      totalPrice: 1220,
      status: "processing",
    },
    {
      _id: 45311,
      user: {
        name: "Amin vz",
      },
      totalPrice: 120,
      status: "processing",
    },
    {
      _id: 67899,
      user: {
        name: "mmad Rezaie",
      },
      totalPrice: 1400,
      status: "processing",
    },
  ];

  return (
    <div className="max-w-6xl mx-5 mt-10">
      <h2 className="text-2xl font-black pb-6 ">Admin Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-15">
        <div className="shadow rounded p-5">
          <h3 className="text-xl mb-4 font-semibold">revenue:</h3>
          <p>10000 $</p>
        </div>
        <div className="shadow rounded p-5">
          <h3 className="text-xl mb-4 font-semibold">Total Orders:</h3>
          <p>200</p>
          <Link to="/admin/orders" className="text-blue-700 text-sm">
            Manage Orders
          </Link>
        </div>
        <div className="shadow rounded p-5">
          <h3 className="text-xl mb-4 font-semibold">Total Products:</h3>
          <p>100</p>
          <Link to="/admin/products" className="text-blue-700 text-sm">
            Manage Products
          </Link>
        </div>
      </div>

      <table className="min-w-full text-left mb-40">
        <thead className="text-gray-600 border-b lg:text-lg text-sm uppercase">
          <th className="py-3">product id</th>
          <th className="py-3">user</th>
          <th className="py-3">total price</th>
          <th className="py-3">status</th>
        </thead>
        <tbody className="text-xs md:text-base">
          {orders.length > 0 ? (
            orders.map((item) => (
              <tr key={item._id} className="text-gray-500">
                <th className="py-1 border-b border-gray-300">{item._id}</th>
                <th className="py-1 border-b border-gray-300">
                  {item.user.name}
                </th>
                <th className="py-1 border-b border-gray-300">
                  {item.totalPrice} $
                </th>
                <th className="py-1 border-b border-gray-300">{item.status}</th>
              </tr>
            ))
          ) : (
            <td colSpan={4} className="text-gray-300 text-center">there is no orders registered!</td>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminHome;
