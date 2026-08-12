import React from "react";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { BsArrowRepeat } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";

function FeatureSection() {
  return (
    <div className="grid grid-col-1 md:grid-cols-3 max-xl:gap-10">
      <div className="flex flex-col items-center">
        <RiShoppingBag4Fill className="text-black w-12 h-12" />

        <h2 className="tracking-tighter text-bold text-base xl:text-xl pt-6 pb-1">
          FREE INTERNATIONAL SHIPPING
        </h2>

        <p className="text-gray-700 tracking-tighter">
            on all orders over $100,000
        </p>
      </div>

      <div className="flex flex-col items-center">
        <BsArrowRepeat className="text-black w-12 h-12" />

        <h2 className="tracking-tighter text-bold text-base xl:text-xl pt-6 pb-1">
          45 DAYS RETURN
        </h2>

        <p className="text-gray-700 tracking-tighter">
            money back guarantee
        </p>
      </div>

      <div className="flex flex-col items-center col-span-1">
        <MdOutlinePayment className="text-black w-12 h-12" />

        <h2 className="tracking-tighter text-bold text-base xl:text-xl pt-6 pb-1">
          SECURE CHECK OUT
        </h2>

        <p className="text-gray-700 tracking-tighter">
            100% secure checkout process
        </p>
      </div>
    </div>
  );
}

export default FeatureSection;
