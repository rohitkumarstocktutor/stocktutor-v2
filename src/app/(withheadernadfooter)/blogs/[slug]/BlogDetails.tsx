"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BsArrowRightShort } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { Iblog } from "@/app/utils/types";
import "@fontsource/alfa-slab-one";

export default function BlogDetails({
  initialBlog,
  initialNewBlogs,
}: {
  initialBlog: Iblog;
  initialNewBlogs: Iblog[];
}) {
  const navigate = useRouter();
  const [blog, setBlog] = useState<Iblog>(initialBlog);
  const [newBlogs, setNewblogs] = useState<Iblog[]>(initialNewBlogs);

  const handleCopy = () => {
    const textToCopy = `https://stocktutor.com/blogs/${initialBlog?.slug}`;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => alert("Link copied to clipboard!"))
      .catch(() => alert("Failed to copy text."));
  };

  return (
    <>
      <div className="container mx-auto pt-[120px]">
        <div className="text-center mb-6">
          <h1
            className="text-3xl text-yellow-400 "
            style={{ fontFamily: "alfa slab one" }}
          >
            {blog?.name}
          </h1>
        </div>
      </div>
      <div className="py-10">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="prose prose-lg max-w-none text-gray-200">
              <div
                className="text-gray-200 text-justify"
                dangerouslySetInnerHTML={{
                  __html: blog?.description.replace(/style="[^"]*"/g, ""),
                }}
              ></div>
            </div>

            <div className="border-t mt-6 pt-4">
              <div className="flex items-center flex-col sm:flex-row md:flex-row lg:flex-row">
                <span className="font-semibold text-yellow-400">Share:</span>
                <div className="ml-4 flex w-full">
                  <input
                    type="text"
                    className="flex-1 p-2 border rounded-l-lg"
                    value={`https://stocktutor.com/blogs/${initialBlog?.slug}`}
                    readOnly
                  />
                  <button
                  onClick={handleCopy} 
                  className="p-2 bg-blue-600 text-white rounded-r-lg">
                    Copy
                  </button>
                </div>
              </div>
            </div>
          </div>

          {newBlogs?.length > 0 && (
            <div className="lg:col-span-4">
              <div className="sticky top-20 p-6 bg-white shadow-md rounded-lg">
                <h4 className="text-xl font-semibold mb-4">Recent Blogs</h4>
                <ul className="space-y-4">
                  {newBlogs.map((blog) => (
                    <li
                      key={blog.slug}
                      className="bg-gray-100 p-4 rounded-lg flex space-x-4"
                    >
                      <div className="w-1/3">
                        <Image
                          src={String(blog?.filesArr[0]?.filename)}
                          alt="image"
                          width={160}
                          height={200}
                          className="rounded-lg object-cover"
                        />
                      </div>
                      <div className="w-2/3">
                        <h5 className="text-sm font-semibold">{blog?.name}</h5>
                        <p className="text-xs text-gray-500">{blog?.author}</p>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {blog?.shortDescription}
                        </p>
                        <div
                          className="text-right mt-2"
                          onClick={() => navigate.push(`/blogs/${blog.slug}`)}
                        >
                          <Link
                            href=""
                            className="text-blue-600 font-semibold flex items-center justify-end"
                          >
                            Read Full{" "}
                            <BsArrowRightShort className="ml-1 text-xl" />
                          </Link>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
