import React, { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import CartContent from "../cart/CartContent";
import { useNavigate } from "react-router-dom";

function CartDrower({isDrowerOpen, handleToggleDrawer}) {
  const navigate = useNavigate()

  const handleCheckOut = (e) => {
    navigate('/checkout')
  }
  return (
    <div
      className={`fixed top-0 right-0 w-full md:w-1/2 lg:w-1/4 h-full
     bg-white shadow-lg transform transition-transform duration-300 z-50
      ${isDrowerOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex justify-end p-5">
        <button onClick={handleToggleDrawer}>
          <IoCloseSharp className="w-6 h-6" />
        </button>
      </div>

      <div className="px-4">
        <h2 className="font-bold text-xl">your carts</h2>
        <CartContent />
      </div>

      <div className="sticky top-1/1 flex-col items-center bg-white justify-center px-4 pb-5">
        <button onClick={handleCheckOut} className="bg-gray-800 text-white w-full hover:bg-black rounded py-1">
            checkout
        </button>
        <p className="text-xs font-light text-gray-400 tracking-tighter mt-1 text-center">
            shipping, taxes, and discount code calculate at check out.
        </p>
      </div>
    </div>
  );
}

export default CartDrower;
