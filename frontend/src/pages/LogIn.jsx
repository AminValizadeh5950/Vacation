import React, { useState } from "react";
import loginImage from "../assets/signUpImage.jpg";
import { Link } from "react-router-dom";

function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  console.log(password, email)

  return (
    <div>
      <div className="xl:w-7xl mx-auto flex md:flex-row flex-col items-center justify-between space-x-20 py-15">
        <div className="md:w-1/2 w-full mx-6">
          <div className="shadow rounded-2xl p-10 xl:w-5/6 mx-6 bg-neutral-200">
            <h2 className="text-xl italic text-center pb-4"> 2A </h2>
            <h2 className="text-2xl font-bold text-center pb-5">
              Hey There 👋
            </h2>
            <p className="text-center pb-14">
              Inter your email and password to login.
            </p>
            <form action="" className="">
              <label className="px-2.5" htmlFor="email">
                Email:
              </label>
              <input
                id="email"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Inter Your Email Here"
                className="w-full mt-2 mb-5 block px-4 py-1 border rounded-2xl"
              />

              <label className="px-2.5" htmlFor="password">
                Password:
              </label>
              <input
                id="password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Inter Your Password Here"
                className="w-full mt-2 block px-4 py-1 border rounded-2xl"
              />

              <button className="text-center mt-10 py-2 rounded-full w-full bg-black hover:bg-gray-600 text-white">
                login
              </button>
              <div className="flex">
                <p className="pt-5 text-gray-600">Don't have an account? </p>
                <Link to="/signUp" className="text-blue-500 pt-5 pl-2">
                  sign up
                </Link>
              </div>
            </form>
          </div>
        </div>
        <div className="md:w-1/2 max-md:hidden">
          <img
            src={loginImage}
            alt="loginImage"
            className="object-cover rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}

export default LogIn;
