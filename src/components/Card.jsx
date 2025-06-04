import React, { useState } from "react";
import data from "../database/data.json";

export default function Card({ selectedCategory }) {
  const [numProjects, setNumProjects] = useState(5);

  const filteredData = selectedCategory
    ? data.filter((item) => item.category === selectedCategory)
    : data;

  const visibleProjects = filteredData.slice(0, numProjects);

  const loadMore = () => {
    setNumProjects(numProjects + 5);
  };

  return (
    <div>
      {visibleProjects.map((item, i) => {
        return (
          <div
            key={i}
            className="mx-auto bg-[#8800ff] w-5/6 flex-col flex p-6 items-center rounded-lg shadow-2xl text-white relative md:hover:shadow-3xl mb-12 md:w-11/12 md:flex-row md:gap-24 md:p-12 dark:bg-[#242435]"
          >
            <a href={item.link}>
              <div className="h-[6rem] w-[10rem] md:h-[12rem] md:w-[20rem]">
                <img
                  className="w-full h-full hover:scale-110 transition duration-100 ease-in hover:border-2 border-white"
                  src={item.img}
                  alt={`${item.title} logo`}
                />
              </div>
            </a>

            <div className="content flex flex-col py-4 pr-4 md:p-2">
              <a href={item.link}>
                <h2 className="text-sm text-purple-200 mb-6 tracking-[0.1rem] font-bold hover:text-[white] dark:hover:text-[#00a3ff] md:text-3xl dark:text-white">
                  {item.title}
                </h2>
              </a>
              <p className="text-xs font-inter md:w-5/6 md:text-lg dark:text-[#acacac]">
                {item.description}
              </p>
              <p className="text-xs italic mt-2 dark:text-[#ababab]">
                Category: {item.category}
              </p>
              <div className="mt-4 text-sm">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Project Page
                </a>{" "}
                |{" "}
                <a
                  href={item.ghLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  GitHub Repo
                </a>
              </div>
            </div>
          </div>
        );
      })}

      {numProjects < filteredData.length && (
        <button
          onClick={loadMore}
          className="text-xl mx-auto block bg-purple-300 rounded-xl hover:bg-purple-400 hover:text-white p-2 my-6 md:mt-2 md:mb-12 md:px-4 md:py-2"
        >
          Load more
        </button>
      )}
    </div>
  );
}
