import React, { useState } from "react";
import { FaUser } from "react-icons/fa6";
import { GiShoppingBag } from "react-icons/gi";
import { Link } from "react-router-dom";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoCloseSharp } from "react-icons/io5";
import SearchBar from "./SearchBar";
import CartDrower from "../layout/CartDrower";

function Navbar() {
  const [isDrowerOpen, setIsDrowerOpen] = useState(false);
  const [openHiBar, setOpenHibar] = useState(false);

  const handleToggleDrawer = () => {
    setIsDrowerOpen(!isDrowerOpen);
  };

  return (
    <>
      <nav className="flex items-center justify-around bg-white py-3">
        {/* logo */}
        <div>
          <h2 className="text-2xl font-bold">
            <Link to="/">2A</Link>
          </h2>
        </div>

        {/* navbar */}
        <ul className="hidden md:flex gap-9">
          <li>
            <Link
              className="text-gray-600 hover:text-gray-800 font-medium uppercase"
              to="/collections/all"
            >
              men
            </Link>
          </li>
          <li>
            <Link
              className="text-gray-600 hover:text-gray-800 font-medium uppercase"
              to="/collections/all"
            >
              women
            </Link>
          </li>
          <li>
            <Link
              className="text-gray-600 hover:text-gray-800 font-medium uppercase"
              to="#"
            >
              top weard
            </Link>
          </li>
          <li>
            <Link
              className="text-gray-600 hover:text-gray-800 font-medium uppercase"
              to="#"
            >
              bottom weard
            </Link>
          </li>
        </ul>

        {/* left icons */}
        <ul className="flex gap-5">

          <li>
            <Link to='admin'>
            <p className="px-3 py-1 bg-gray-700 text-white text-xs rounded">admin</p>
            </Link>
          </li>
          <li>
            <Link className="text-gray-600 hover:text-gray-800" to="/profile">
              <FaUser className="w-5 h-5" />
            </Link>
          </li>
          <li>
            <button
              onClick={handleToggleDrawer}
              className="relative text-gray-600 hover:text-gray-800"
            >
              <GiShoppingBag className="w-5 h-5" />
              <span className="absolute -top-2 text-white bg-red-500 px-2 rounded-full text-xs">
                0
              </span>
            </button>
          </li>
          <li>
            <button className="text-gray-600 hover:text-gray-800">
              <SearchBar />
            </button>
          </li>

          {/* set a hibar for mobile devices */}
          <li className="md:hidden">
            <button
              onClick={() => setOpenHibar(!openHiBar)}
              className="text-gray-600 hover:text-gray-800"
            >
              <HiBars3BottomRight className="w-5 h-5 text-gray-600" />
            </button>
          </li>
        </ul>
      </nav>
      <CartDrower
        handleToggleDrawer={handleToggleDrawer}
        isDrowerOpen={isDrowerOpen}
      />

      {/* mobile navigation */}
      <div
        className={`fixed top-0 left-0 w-2/3 md:w-1/3 bg-white h-full
            transform transition-transform duration-300 z-50 
            ${openHiBar ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* close button */}
        <div className="flex justify-end p-4 cursor-pointer">
          <button onClick={() => setOpenHibar(false)}>
            <IoCloseSharp className="w-8 h-8 text-gray-600 hover:text-black" />
          </button>
        </div>
        <ul>
          <li className="mx-5 py-2 text-gray-600 hover:text-black text-sm border-b border-gray-300">
            <Link to="#"> men </Link>
          </li>
          <li className="mx-5 py-2 text-gray-600 hover:text-black text-sm border-b border-gray-300">
            <Link to="#"> women </Link>
          </li>
          <li className="mx-5 py-2 text-gray-600 hover:text-black text-sm border-b border-gray-300">
            <Link to="#"> top weard </Link>
          </li>
          <li className="mx-5 py-2 text-gray-600 hover:text-black text-sm ">
            <Link to="#"> bottom weard </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
