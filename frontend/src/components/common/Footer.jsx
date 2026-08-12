import React from "react";
import { FaMeta } from "react-icons/fa6";
import { LuInstagram } from "react-icons/lu";
import { RiTwitterXLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { IoCall } from "react-icons/io5";

function Footer() {
  return (
    <footer>
      <div className="py-12 border-t grid grid-cols-1 md:grid-cols-4 px-35 gap-7">
        <div className="col-span-1 text-sm">
          <h2 className="text-lg font-bold"> News Letter</h2>
          <p className="text-gray-500 pt-5">
            be the first to hear about new products, excusive events, and online
            offers.
          </p>
          <div className="my-3">
            <Link to="#">sign up and get 10% off on your first order!</Link>
          </div>

          <form action="" className="flex">
            <input
              type="text"
              placeholder="Inter your email"
              className="px-3 py-1 bg-white text-gray-500 w-full text-sm
              border-t border-b border-l border-gray-500 rounded-l focus:outline-none focus:ring-2"
              required
            />
            <button
              type="submit"
              className="bg-gray-700 hover:bg-black text-sm text-white px-4 py-1 rounded-r"
            >
              subscribe
            </button>
          </form>
        </div>
        {/* links */}
        <div>
          <h2 className="pb-5 font-bold">Shop</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Men's Top Wearing
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Women's Top Wearing
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Men's Bottom Wearing
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Women's Bottom Wearing
              </Link>
            </li>
          </ul>
        </div>

        {/* contacts */}
        <div className="">
          <h2 className="pb-5 font-bold">Support</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                About Us
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                Features
              </Link>
            </li>
          </ul>
        </div>

        {/* follow us */}
        <div>
          <h2 className="pb-5 font-bold">Follow Us</h2>
          <ul className="space-y-2 text-sm flex gap-3">
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                <FaMeta className="w-6 h-6" />
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                <LuInstagram className="w-6 h-6" />
              </Link>
            </li>
            <li>
              <Link to="#" className="text-gray-600 hover:text-black">
                <RiTwitterXLine className="w-6 h-6"/>
              </Link>
            </li>
          </ul>

          <h2 className="py-5 font-bold">Call Us </h2>
          <div className="flex gap-3 items-center">
          <IoCall className="w-5 h-5" />
          <span className="font-bold"> 0123-456-789 </span>
          </div>
        </div>
      </div>
      <div className="container mx-auto py-3 border-t border-gray-200 text-center text-gray-500 text-xs">
        <p className="tracking-tighter">©2025 - compileTab, All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
