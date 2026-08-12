import React, { useState } from "react";

function EditProductPage() {
  const [productData, setProductData] = useState({
    name: "",
    gender: "",
    category: "",
    size: [],
    color: [],
    material: "",
    sku: "",
    description: "",
    price: 0,
    number: 0,
    image: [
      {
        url: "https://picsum.photos/200?random=33",
      },
      {
        url: "https://picsum.photos/200?random=34",
      },
    ],
  });

  const handleChange = (e) => {
    setProductData((preveData) => ({
      ...preveData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageUpload = (e) => {
    console.log(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(productData);
  };

  return (
    <div className="max-w-5xl mx-auto my-10 rounded-2xl shadow-xl pb-4">
      <h2 className="text-2xl py-8 px-4 font-semibold">edit Product</h2>
      <form action="" onSubmit={handleSubmit}>
        {/* name input */}
        <div className="mx-5 pb-6">
          <label htmlFor="" className="block pb-2">
            name
          </label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          />
        </div>

        {/* descroption input */}
        <div className="mx-5 pb-6">
          <label htmlFor="" className="block pb-2">
            descroption
          </label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            rows={3}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* price input */}
          <div className="mx-5 pb-6">
            <label htmlFor="" className="block pb-2">
              price
            </label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleChange}
              className="p-1 text-gray-700 w-full rounded border border-gray-400"
            />

            {/* number input */}
          </div>
          <div className="mx-5 pb-6">
            <label htmlFor="" className="block pb-2">
              count in stuck
            </label>
            <input
              type="number"
              name="number"
              value={productData.number}
              onChange={handleChange}
              className="p-1 text-gray-700 w-full rounded border border-gray-400"
            />
          </div>
        </div>

        {/* sku input */}
        <div className="mx-5 pb-6">
          <label htmlFor="" className="block pb-2">
            SKU
          </label>
          <input
            type="text"
            name="sku"
            value={productData.sku}
            onChange={handleChange}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          />
        </div>

        {/* size input */}
        <div className="mx-5 pb-6">
          <label className="block pb-2">Sizes (comma separated)</label>

          <input
            type="text"
            name="size"
            value={
              Array.isArray(productData.size) ? productData.size.join(", ") : ""
            }
            onChange={(e) => {
              setProductData((prevData) => ({
                ...prevData,
                size: e.target.value.split(",").map((s) => s.trim()),
              }));
            }}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          />
        </div>

        {/* color input */}
        <div className="mx-5 pb-6">
          <label htmlFor="" className="block pb-2">
            colors (comma seprated)
          </label>
          <input
            type="text"
            name="color"
            value={
              Array.isArray(productData.color)
                ? productData.color.join(", ")
                : ""
            }
            onChange={(e) => {
              setProductData((preveData) => ({
                ...preveData,
                color: e.target.value.split(",").map((c) => c.trim()),
              }));
            }}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          />
        </div>

        {/* all these items should be select options */}
        {/* <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
  
          <div className="mx-5 pb-6">
            <label htmlFor="" className="block pb-2">
              gender
            </label>
            <input
              type="text"
              name="gender"
              value={productData.gender}
              onChange={handleChange}
              className="p-1 text-gray-700 w-full rounded border border-gray-400"
            />
          </div>


          <div className="mx-5 pb-6">
            <label htmlFor="" className="block pb-2">
              category
            </label>
            <input
              type="text"
              name="category"
              value={productData.category}
              onChange={handleChange}
              className="p-1 text-gray-700 w-full rounded border border-gray-400"
            />
          </div>


        <div className="mx-5 pb-6">
          <label className="block pb-2">
            material
          </label>
          <input
            type="text"
            name="material"
            value={productData.material}
            onChange={handleChange}
            className="p-1 text-gray-700 w-full rounded border border-gray-400"
          />
        </div>
        </div> */}

        <div className="mx-5 pb-17">
          <label htmlFor="" className="block pb-2">
            select image
          </label>
          <input
            type="file"
            onChange={handleImageUpload}
            name="image"
            className="p-1 text-gray-700 bg-gray-300 cursor-pointer rounded border border-gray-300 hover:bg-gray-400"
          />
          <div className="flex items-center gap-5 mt-3">
            <img className="object-cover rounded w-25 h-25" src={productData.image[0].url} alt={productData.image[0].alt || 'product image'} />
            <img className="object-cover rounded w-25 h-25" src={productData.image[1].url} alt={productData.image[1].alt || 'product image'} />
          </div>
        </div>

        <button
          className="w-1/2 py-2 mx-auto flex items-center justify-center
          rounded-full bg-green-600 text-white hover:cursor-pointer hover:bg-green-700"
        >
          update product
        </button>
      </form>
    </div>
  );
}

export default EditProductPage;
