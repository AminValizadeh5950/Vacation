import React from "react";
import { FaMeta } from "react-icons/fa6";
import { LuInstagram } from "react-icons/lu";
import { RiTwitterXLine } from "react-icons/ri";

function TopBar() {
  return (
    <div className="bg-red-500 text-white flex items-center justify-around">
      {/* right logos */}
      <div className="hidden md:flex gap-6 py-2">
        <a href="#"><FaMeta className="w-5 h-5 hover:text-gray-300" /></a>
        <a href="#"><LuInstagram className="w-5 h-5" /></a>
        <a href="#"><RiTwitterXLine className="w-5 h-5"/></a>
      </div>


      {/* motto */}
      <div className="max-md:text-sm text-center max-md:grow"><span>
        we ship worldwide - fast and reliable shopping
      </span></div>
      

      
      {/* numver */}
      <a className="hidden md:block" href="tel:1324567890"> +1 (234) 567-890 </a>
    </div>
  );
}

export default TopBar;
