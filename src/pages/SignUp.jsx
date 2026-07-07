import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosAPI from "../../api/axiosAPI";
import { UserContext } from "../context/userContext";

const SignUp = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [errors, setErrors] = useState("");
  let navigate = useNavigate();

  let register = async (e) => {
    try {
      e.preventDefault();
      let data = { name, email, password };
      let res = await axiosAPI.post("/api/users/register",data, {withCredentials: true});

      if (res.status == 200) {
        navigate("/");
      }
    } catch (e) {
      setErrors(Object.keys(e.response.data.errors));
    }
  };

  return (
    <>
      {" "}
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            onSubmit={register}
            className="p-4 space-y-6 bg-white rounded shadow-md"
          >
            <h1 className="text-2xl text-center bold">Register Form</h1>
            <ul className="list-disc mx-6">
              {!!errors.length &&
                errors.map((e, i) => (
                  <li className="text-red-700 text-sm mb-2" key={i}>
                    {e} field is required!
                  </li>
                ))}
            </ul>
            <div>
              <label
                className="block text-sm/6 font-medium text-black"
              >
                Name
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="email"
                  className="shadow border border-green-600 rounded w-full px-3 py-2 text-gray-600 focus:outline-none"
                  placeholder="Mg Mg..."
                />
              </div>
            </div>
            <div>
              <label
                className="block text-sm/6 font-medium text-black"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  type="email"
                  autoComplete="email"
                  className="shadow border border-green-600 rounded w-full px-3 py-2 text-gray-600 focus:outline-none"
                  placeholder="sample@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  className="block text-sm/6 font-medium text-black"
                >
                  Password
                </label>
              </div>
              <div className="mt-2">
                <input
                  type="password"
                  autoComplete="current-password"
                  className="shadow border border-green-600 rounded w-full px-3 py-2 text-gray-600 focus:outline-none"
                  placeholder="xxxxxxxxx"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-green-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-green-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
              >
                Register
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            <Link
              to="/signIn"
              className="font-semibold text-green-400 hover:text-green-300"
            >
              You can Login Here!
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUp;
