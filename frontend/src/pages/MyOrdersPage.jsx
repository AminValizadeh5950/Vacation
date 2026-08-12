import React, { useEffect, useState } from "react";

function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const mocOrders = [
      {
        _id: "1234",
        createdAt: new Date(),
        sippingAddress: { city: "Hamedan", country: "Iran" },
        orderItems: [
          { name: "mmad", Image: "https://picsum.photos/200?random=1" },
        ],
        totalPrice: 1214,
        isPaid: true,
      },
      {
        _id: "4321",
        createdAt: new Date(),
        sippingAddress: { city: "IslamShahr", country: "Iran" },
        orderItems: [
          { name: "mmad", Image: "https://picsum.photos/200?random=2" },
        ],
        totalPrice: 100,
        isPaid: true,
      },
    ];
    setTimeout(() => {
      setOrders(mocOrders);
    }, 1000);
  }, []);

  return (
    <div className="max-md:px-2">
      <h2 className="font-bold text-xl pb-10">My Orders:</h2>
      <table className="text-xs md:text-base">
        <thead className="uppercase bg-gray-100 text-gray-600 lg:text-sm">
          <tr>
            <th className="md:px-4 md:py-2 px-2 py-1">Image</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Order ID</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Created</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Shipping Address</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Items</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Price</th>
            <th className="md:px-4 md:py-2 px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr className="border-b" key={order._id}>
              <th className="py-3">
                <img
                  src={order.orderItems[0].Image}
                  alt="image1"
                  className="md:w-25 md:h-25 w-15 h-15 rounded"
                />
              </th>
              <th>#{order._id}</th>
              <th className="font-light text-gray-600">
                {new Date(order.createdAt).toDateString()} <br/>
                {new Date(order.createdAt).toTimeString().slice(0, 5)}
              </th>
              <th className="font-medium">
                {order.sippingAddress.country} {','} {order.sippingAddress.city}
              </th>

              <th className="font-medium">{order.orderItems.length}</th>
              <th>{order.totalPrice}</th>
              <th className="font-medium"><span className={`px-3 py-1 text-white rounded-full opacity-50 ${order.isPaid? 'bg-green-600' : 'bg-red-400'}`}>{order.isPaid? 'paid' : 'in process'}</span></th>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyOrdersPage;
