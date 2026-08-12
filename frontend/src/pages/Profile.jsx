import React from "react";
import MyOrdersPage from "./MyOrdersPage";

function Profile() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto pt-10 xl:w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          <div className="">
            <div className="shadow p-5 rounded">
              <h2 className="text-xl md:text-2xl font-bold mb-5">
                Amin Valizadeh
              </h2>
              <p className="text-gray-700 mb-10"> amin.example@gmail.com </p>
              <button className="py-2 bg-red-400 hover:bg-red-600 text-white w-full rounded-2xl text-center">
                log out
              </button>
            </div>
          </div>

          <div className="xl:col-span-3 lg:col-span-2 flex justify-end">
            <MyOrdersPage />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
{
  /* <div className="flex-col flex min-h-screen">
      <div className="grow container mx-auto px-4">
        <div className="shadow-lg p-5 rounded-xl w-full md:w-1/2 lg:w-1/4 flex flex-col md:flex-row">
          <div className="w-full m-5">
            <h2 className="text-xl md:text-2xl font-bold mb-5">
              Amin Valizadeh
            </h2>
            <p className="text-gray-700 mb-10"> amin.example@gmail.com </p>
            <button className="py-2 bg-red-400 hover:bg-red-600 text-white w-full rounded-2xl text-center">
              log out
            </button>
          </div>
        </div>
      </div>

    </div> */
}
