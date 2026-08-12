import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";


const newArrivals = [
    {
      _id: 1,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=1",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 2,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=2",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 3,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=3",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 4,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=4",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 5,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=5",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 6,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=6",
          altTxt: "lord jacket",
        },
      ],
    },
    {
      _id: 7,
      price: 120,
      name: "lord jacket",
      imagas: [
        {
          url: "https://picsum.photos/200?random=7",
          altTxt: "lord jacket",
        },
      ],
    },
  ];


function NewArrivals() {
  

  //   constant the variables
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handelMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handelMouseMove = (e) => {
    if (isDragging) {
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = x - startX;
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handelMouseUpOrLeave = (e) => {
    setIsDragging(false);
  };

  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  const updateScrollButton = () => {
    const container = scrollRef.current;

    if (container) {
      const rightscrollable =
        container.scrollLeft + container.clientWidth <=
        container.scrollWidth - 2;

      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(rightscrollable);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (container) {
      container.addEventListener("scroll", updateScrollButton);
      updateScrollButton;
      return () => {container.removeEventListener('scroll', updateScrollButton)}
    }
  }, []);

  return (
    <section className="xl:w-7xl mx-auto my-30 relative">
      <div className="text-center px-8">
        <h2 className="font-bold md:text-4xl text-2xl">EXPLORE NEW ARRIVALS</h2>
        <p className="text-gray-700 tracking-wider max-md:text-xs pt-5">
          explore the latest styles stright off the runway, freshly added to
          keep your wardrop on the cutting edge of fashion
        </p>
      </div>

      {/* scroll buttons */}
      <div className="absolute top-25 right-0 space-x-4">
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`p-3 rounded shadow ${
            !canScrollLeft ? "bg-gray-200 text-gray-500 cursor-not-allowed" : ""
          }`}
        >
          <IoIosArrowBack className="w-6 h-6" />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`p-3 rounded shadow ${
            !canScrollRight
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : ""
          }`}
        >
          <IoIosArrowForward className="w-6 h-6" />
        </button>
      </div>

      {/* scrollable section */}
      <div
        onMouseDown={handelMouseDown}
        onMouseLeave={handelMouseUpOrLeave}
        onMouseMove={handelMouseMove}
        onMouseUp={handelMouseUpOrLeave}
        ref={scrollRef}
        className={`container mx-auto mt-25 flex gap-6 overflow-x-scroll relative max-md:mx-4 
            ${isDragging ? "cursor-grabbing" : "cursor-grab"}
            `}
      >
        {newArrivals.map((product) => (
          <div
            key={product._id}
            className="relative min-w-[80%] sm:min-w-[50%] lg:min-w-[30%]"
          >
            <img
              draggable="false"
              src={product.imagas[0].url}
              alt={product.imagas[0].altTxt}
              className="w-full object-cover rounded-2xl"
            />
            <Link to="#" className="block" draggable="false">
              <div className="absolute backdrop-blur-md p-3 bottom-0 left-0 right-0">
                <p className="font-bold max-md:text-sm text-lg ">
                  {product.name}
                </p>
                <span className="max-md:text-xs">$ {product.price} </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default NewArrivals;
