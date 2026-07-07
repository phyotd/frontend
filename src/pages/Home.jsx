import React, { useEffect, useState } from "react";
import NewItem from "../components/NewsItem";
import Pagination from "../components/Pagination";
import { useLocation } from "react-router-dom";
import axiosAPI from "../../api/axiosAPI";

const Home = () => {
  let [newsData, setNewsData] = useState([]);
  let [dataLinks, setDataLinks] = useState();

  let location = useLocation();
  let search = new URLSearchParams(location.search);
  let page = search.get("page");
  page = parseInt(page) ? parseInt(page) : 1;

  useEffect(() => {
    const fetchNews = async () => {
      let response = await axiosAPI.get("/api/news?page=" + page);

      if (response.status == 200) {
        const data = await response.data;

        setNewsData(data.data);
        setDataLinks(data.dataLinks);

        window.scroll({ top: 0, left: 0, behavior: "smooth" });
      }
    };

    fetchNews();
  }, [page]);

  let deleteNews = (deletedId) => {
    console.log(page);
    if (newsData.length == 1 && page > 1) {
      navigation.navigate("/?page=" + (page - 1));
    } else {
      setNewsData((prev) => prev.filter((item) => item._id != deletedId));
    }
  };

  return (
    <>
      <div className="space-y-3">
        <div className="mx-auto p-8">
          <div className="space-y-6">
            {newsData !== undefined &&
              !!newsData.length &&
              newsData.map((news) => (
                <NewItem news={news} deletedNews={deleteNews} key={news._id} />
              ))}

            {!!dataLinks && newsData.length !== 0 && (
              <Pagination links={dataLinks} page={page || 1} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
