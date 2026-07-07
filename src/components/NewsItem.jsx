import React from "react";
import axiosAPI from "../../api/axiosAPI";
import { Link } from "react-router-dom";

const NewsItem = ({ news, deletedNews }) => {
  const deleteNews = async () => {
    let res = await axiosAPI.delete("/api/news/" + news._id);

    if (res.status == 200) {
      deletedNews(news._id);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl text-green-800 font-semibold">
            {news.title}
          </h2>
          <p className="text-grey-600 mt-2">{news.description}</p>
        </div>
        <div className="p-6">
          <span className="text-sm text-gray-500">
            Published on : {news.createdAt}
          </span>
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-gray-500">Author: {news.author}</span>
            <div className="">
              <Link
                to={"/detailNews/" + news._id}
                className="bg-gray-600 text-white p-3 rounded-lg"
              >
                Details
              </Link>
              <Link
                onClick={deleteNews}
                className="ml-2 bg-red-600 text-white p-3 rounded-lg"
              >
                Delete
              </Link>
              <Link
                to={"/updateNews/" + news._id}
                className="mx-2 bg-blue-600 text-white p-3 rounded-lg"
              >
                Update
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsItem;
