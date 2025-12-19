"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";
import "tailwindcss/tailwind.css";
import { FaArrowRight } from "react-icons/fa6";

interface BlogCardProps {
  name: string;
  filesArr: any;
  id: number;
  image: string;
  title: string;
  slug: string;
}

const Card = ({
  image,
  title,
  onClick,
}: {
  image: string;
  title: string;
  onClick: () => void;
}) => (
  <div
    className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-between w-full cursor-pointer"
    onClick={onClick}
  >
    <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden rounded-t-lg">
      <Image
        src={image}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="w-full h-full object-center"
      />
    </div>

    <div
      className="p-2 sm:p-3 md:p-4 flex justify-between items-center font-poppins"
      style={{ backgroundColor: "rgba(1, 20, 34, 1)" }}
    >
      <div>
        <h2 className="text-[whitesmoke] text-xs xs:text-xs sm:text-base md:text-base lg:text-base font-normal hover:text-yellow-500">
          {title}
        </h2>
      </div>
      <div className="text-yellow-500">
        <FaArrowRight />
      </div>
    </div>
  </div>
);

// Skeleton Loader for the Blog Cards
const SkeletonCard = () => (
  <div className="bg-gray-200 animate-pulse rounded-lg shadow-md flex flex-col justify-between w-full cursor-default">
    <div className="h-32 sm:h-40 md:h-48 bg-gray-300 rounded-t-lg"></div>
    <div className="p-4 space-y-2">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-4 bg-gray-300 rounded w-1/4"></div>
    </div>
  </div>
);

const Blogs = () => {
  const [blogs, setBlogs] = useState<BlogCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    axios
      .get("https://api.stocktutor.live/blog")
      .then((response) => {
        setBlogs(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  const handleClick = (slug: string) => {
    router.push(`/blogs/${slug}`);
  };

  return (
    <div
      className="mx-auto mt-16 py-8 px-4 sm:px-6 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-8"
      style={{ backgroundColor: "white", justifyContent: "space-around" }}
    >
      <div className="lg:w-1/2 w-full flex flex-col">
        <div className="" style={{ fontFamily: "Alfa Slab One" }}>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-yellow-500">
            STOCKTUTOR&apos;S
          </h1>
          <h1
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mt-2"
            style={{ lineHeight: 1.2 }}
          >
            EXCLUSIVE
          </h1>
          <h1
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mt-2"
            style={{ lineHeight: 1.2 }}
          >
            BLOGS
          </h1>
        </div>
        <div className="mt-4 sm:mt-6 md:mt-8 lg:mt-12">
          <ul
            className="list-disc list-inside space-y-2 text-base sm:text-base md:text-xl lg:text-2xl text-gray-900 font-semibold xs:font-semibold sm:font-bold md:font-bold lg:font-bold"
            style={{ lineHeight: 1.5 }}
          >
            <li>Written By Industry Experts</li>
            <li>From the industry research</li>
            <li>Daily updates</li>
            <li>Trading Strategies</li>
          </ul>
        </div>
      </div>

      <div className="lg:w-1/2 w-full grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : blogs
              .slice(0, 4)
              .map((card) => (
                <Card
                  key={card.id}
                  image={card.filesArr[0]?.filename}
                  title={card.name}
                  onClick={() => handleClick(card.slug)}
                />
              ))}
      </div>
    </div>
  );
};

export default Blogs;
