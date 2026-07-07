import React, { useState } from "react";
import axiosAPI from "../../api/axiosAPI";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";

const DetailNews = () => {
  let { id } = useParams();
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [author, setAuthor] = useState("");
  let [types, setTypes] = useState("");

  useEffect(() => {
    let fetchData = async () => {
      if (id) {
        let news = await axiosAPI("/api/news/" + id);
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

  return (
    <>
      <div className="mx-auto p-8 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
          <Link to={"/"} className="mb-5 flex "><FaArrowLeft className="mt-1 mr-2"/> Back</Link>
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Detail News</h1>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-500">
              Title
            </label>
            <label className="font-semibold text-xl">{title}</label>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-500 mt-6">
              Description
            </label>
            <label className="font-semibold text-xl">{description}</label>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-500 mt-6">
              Author
            </label>
            <label className="font-semibold text-xl">{author}</label>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-500 mt-6">
              Types
            </label>
            <label className="font-semibold text-xl">{types}</label>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailNews;
