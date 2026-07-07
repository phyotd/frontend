import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import axiosAPI from "../../api/axiosAPI";

const SignIn = () => {
  let { user, dispatch } = useContext(UserContext);
  console.log(user);

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [errors, setErrors] = useState("");
  let navigate = useNavigate();

  let login = async (e) => {
    try {
      e.preventDefault();
      let data = { email, password };
      let res = await axiosAPI.post("/api/users/login", data, {
        withCredentials: true,
      });

      if (res.status == 200) {
        dispatch({ type: "LOGIN", payload: res.data });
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
            onSubmit={login}
            method="POST"
            className="p-4 space-y-6 bg-white rounded shadow-md"
          >
            <h1 className="text-2xl text-center bold">Login Form</h1>
            <ul className="list-disc mx-6">
              {!!errors.length &&
                errors.map((e, i) => (
                  <li className="text-red-700 text-sm mb-2" key={i}>
                    {e} field is required!
                  </li>
                ))}
            </ul>
            <div>
              <label className="block text-sm/6 font-medium text-black">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="shadow border border-green-600 rounded w-full px-3 py-2 text-gray-600 focus:outline-none"
                  placeholder="sample@gmail.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm/6 font-medium text-black">
                  Password
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-green-400 hover:text-green-300"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="shadow border border-green-600 rounded w-full px-3 py-2 text-gray-600 focus:outline-none"
                  placeholder="xxxxxxxxx"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-green-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-green-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{" "}
            <Link
              to="/signUp"
              className="font-semibold text-green-400 hover:text-green-300"
            >
              Register Here!
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignIn;
