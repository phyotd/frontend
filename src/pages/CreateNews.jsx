import React, { useContext, useState } from "react";
import axiosAPI from "../../api/axiosAPI";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { UserContext } from "../context/userContext";

const CreateNews = () => {
  let { name } = useContext(UserContext);
  // console.log(name);
  let { id } = useParams();
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [author, setAuthor] = useState("");
  let [types, setTypes] = useState("");
  let [errors, setErrors] = useState([]);

  useEffect(() => {
    let fetchData = async () => {
      if (id) {
        let news = await axiosAPI.get("/api/news/" + id);
        if (news.status == 200) {
          setTitle(news.data.title);
          setDescription(news.data.description);
          setAuthor(news.data.author);
          setTypes(news.data.types);
        }
      }
    };
    fetchData();
  }, [id]);

  let sumitNews = async (event) => {
    try {
      event.preventDefault(); // to prevent the reload page
      let news = { title, description, author, types };

      let res;

      if (id) {
        res = await axiosAPI.patch("/api/news/" + id, news);
      } else {
        res = await axiosAPI.post("/api/news", news);
      }

      if (res.status == 200) {
        navigation.navigate("/");
      }
    } catch (e) {
      setErrors(Object.keys(e.response.data.errors));
    }
  };

  return (
    <>
      <div className="mx-auto p-8 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {id ? "Edit" : "Create"} News
          </h1>

          <ul className="list-disc mx-6">
            {!!errors.length &&
              errors.map((e, i) => (
                <li className="text-red-700 text-sm mb-2" key={i}>
                  {e} field is required!
                </li>
              ))}
          </ul>

          <form action="" onSubmit={sumitNews}>
            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-500">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter Title ..."
                className="mt-1 block border border-gray-300 rounded-md shadow-sm w-full p-2"
              />
            </div>

            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-500 mt-6">
                Description
              </label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter Description ..."
                className="mt-1 block border border-gray-300 rounded-md shadow-sm w-full p-2 "
              />
            </div>

            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-500 mt-6">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Enter author  ..."
                className="mt-1 block border border-gray-300 rounded-md shadow-sm w-full p-2"
              />
            </div>

            <div className="mt-5">
              <label className="block text-sm font-medium text-gray-500 mt-6">
                Types
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={types}
                  onChange={(e) => setTypes(e.target.value)}
                  placeholder="Enter author  ..."
                  className="mt-1 block border border-gray-300 rounded-md shadow-sm w-full p-2"
                />
                {/* <button className="bg-green-600 mt-1 py-2 px-4 text-white hover:bg-green-700 rounded-md transition">
                  +
                </button> */}
              </div>

              <div className="mt-5">
                <button
                  type="submit"
                  className="w-full bg-green-600 mt-1 py-2 px-4 text-white hover:bg-green-700 rounded-md transition"
                >
                  {id ? "Update" : "Create"} News
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateNews;
