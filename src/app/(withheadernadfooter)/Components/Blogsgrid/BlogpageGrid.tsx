"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

const BlogGrid: React.FC = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [blogsPerPage, setBlogsPerPage] = useState(6);
  const navigate = useRouter();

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

  // Pagination logic
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Skeleton loader component
  const SkeletonLoader = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
      {Array.from({ length: blogsPerPage }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md"
        >
          <div className="bg-gray-300 h-48 w-full"></div>
          <div className="p-6">
            <div className="bg-gray-300 h-6 w-3/4 mb-4"></div>
            <div className="bg-gray-300 h-4 w-1/2 mb-4"></div>
            <div className="bg-gray-300 h-4 w-1/4"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {loading ? (
        <SkeletonLoader />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
            {currentBlogs.map((blog: any) => (
              <Link href={`/blogs/${blog.slug}`} key={blog.id}>
                <div className="group cursor-pointer bg-white bg-opacity-10 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="relative">
                    <Image
                      src={blog.filesArr[0]?.filename}
                      alt={blog.title}
                      width={500}
                      height={500}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-4 lg:p-6 md:p-6 text-white mb-4 group-hover:text-yellow-400">
                    <h3 className="text-sm md:text-lg lg:text-xl transition-colors">
                      {blog.name}
                    </h3>
                    <p className="text-gray-400 mb-4 line-clamp-2 overflow-hidden text-ellipsis">
                      {blog.shortDescription || "No description available."}
                    </p>
                    <div className="flex items-center float-right justify-between">
                      <button className="text-sm md:text-lg lg:text-lg flex items-center">
                        Read More <FiArrowRight className="ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-8">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-4 py-2 mx-1 text-sm md:text-base ${
                  currentPage === i + 1
                    ? "bg-yellow-400 text-white"
                    : "bg-gray-200 text-gray-700"
                } rounded-lg hover:bg-yellow-400 hover:text-white`}
                onClick={() => handlePageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default BlogGrid;
