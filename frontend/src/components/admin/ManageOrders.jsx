import React from "react";

function ManageOrders() {
  const orders = [
    {
      _id: 1234,
      user: {
        name: "MMad Jafari",
      },
      status: "processing",
      price: 121,
    },
    {
      _id: 1235,
      user: {
        name: "MMad Faraji",
      },
      status: "processing",
      price: 180,
    },
  ];

  const handleStatus = (orderId, status) => {
    console.log(`the order ${orderId} is:  ${status}`);
  };
  return (
    <div className="max-w-6xl my-10 pb-4">
      <h2 className="text-2xl py-8 px-9 font-semibold">Orders Management</h2>

      <table className="w-full text-left mx-15">
        <thead className="text-sm uppercase bg-gray-300">
          <tr>
            <th className="py-2 px-3">order ID</th>
            <th className="py-2 px-3">customer</th>
            <th className="py-2 px-3">price</th>
            <th className="py-2 px-3">status</th>
          </tr>
        </thead>
        <tbody className="text-gray-600">
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order._id} className="border-b border-gray-400">
                <td className="pb-2 pt-5 px-3"># {order._id}</td>
                <td className="pb-2 pt-5 px-3">{order.user.name}</td>
                <td className="pb-2 pt-5 px-3">{order.price} $</td>
                <td className="pb-2 pt-5 px-3">
                  <select
                    name="status"
                    onChange={(e) => handleStatus(order._id, e.target.value)}
                    className="rounded border py-0.5 pr-8 bg-gray-200 hover:bg-gray-300 "
                  >
                    <option value="processing">processing</option>
                    <option value="shipped">shipped</option>
                    <option value="delivered">delivered</option>
                    <option value="canceled">canceled</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <td colSpan={4} className="text-center">
              no order registered
            </td>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageOrders;
