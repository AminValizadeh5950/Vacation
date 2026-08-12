import React from "react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    title: "jeans",
    price: 120,
    color: "blue",
    size: "xl",
    finalPrice: 110,
    image: "https://picsum.photos/200?random=13",
  },
  {
    id: 2,
    title: "jeans",
    price: 150,
    color: "black",
    size: "sm",
    finalPrice: 140,
    image: "https://picsum.photos/200?random=10",
  },
];

function CheckOutPage() {
    const navigate = useNavigate()

  return (
    <div className="xl:w-7xl mx-auto ">
      <h2 className="uppercase text-xl pl-8 pt-10 font-bold">checkout</h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
        <div className="m-9 p-6 bg-gray-100 rounded">
          <h3 className="text-lg pb-2">Content Details</h3>
          <form action="" onSubmit={() => navigate('/payment')}>
            {/* email input */}
            <label className="block text-gray-500 pb-2" htmlFor="email">
              email:
            </label>
            <input
              type="email"
              name="email"
              id="email"
              disabled
              className="w-full py-1 border mr-10 px-3 text-gray-600 bg-gray-300 rounded-xl mb-5"
              value={"example@gmail.com"}
            />

            <h3 className="text-lg pb-2 pt-3">Delivery</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* name input */}
              <div>
                <label className="block text-gray-500 pb-2" htmlFor="firstName">
                  first name:
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
                />
              </div>

              {/* last name input */}
              <div>
                <label className="block text-gray-500 pb-2" htmlFor="lastName">
                  last name:
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
                />
              </div>
            </div>
            {/* address input */}
            <label className="block text-gray-500 pb-2" htmlFor="address">
              address:
            </label>
            <input
              type="text"
              name="address"
              id="address"
              className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
            />

            <div className="grid grid-cols-2 gap-4">
              {/* city input */}
              <div className="">
                <label className="block text-gray-500 pb-2" htmlFor="city">
                  city:
                </label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
                />
              </div>

              <div className="">
                <label
                  className="block text-gray-500 pb-2"
                  htmlFor="postalCode"
                >
                  postal code:
                </label>
                <input
                  type="text"
                  name="postalCode"
                  id="postalCode"
                  className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
                />
              </div>
            </div>
            {/* country */}
            <label className="block text-gray-500 pb-2" htmlFor="country">
              country:
            </label>
            <input
              type="text"
              name="country"
              id="country"
              className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
            />

            {/* phone number input */}
            <label className="block text-gray-500 pb-2" htmlFor="phone">
              phone number:
            </label>
            <input
              type="text"
              name="phone"
              id="phone"
              className="w-full py-1 mb-5 border mr-10 px-3 text-gray-600 bg-gray-100 rounded-xl"
            />

            <button
              type="submit"
              className="w-full bg-black text-white hover:bg-gray-800 rounded-full py-2 mt-6 font-bold"
            >
              continue
            </button>
          </form>
        </div>

        <div className="max-xl:mx-6">
          <h2 className="text-lg py-8">Order Summery</h2>
          <div className="flex flex-col gap-4">
            {products.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-center pb-3">
                  <div className="flex items-center gap-3">
                    <img
                      className="w-20 h-30 rounded"
                      src={item.image}
                      alt={item.title}
                    />
                    <p className="font-semibold text-lg"> {item.title} </p>
                  </div>
                  <div className="flex flex-col gap-2 border rounded border-gray-200 p-2">
                    <span>{item.color}</span>
                    <span>{item.size}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="line-through decoration-red-400 text-gray-600">
                      {item.price} $
                    </span>
                    <span>{item.finalPrice} $</span>
                  </div>
                </div>
                <hr className="py-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckOutPage;
