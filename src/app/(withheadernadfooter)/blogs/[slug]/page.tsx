import React from "react";
import BlogDetails from "./BlogDetails";
import {
    addViewCountBySlug,
    getBlogBySlug,
    getBlogs,
} from "@/app/services/blog.service";
import { headers } from "next/headers";

const BlogDetail = async ({ params }: { params: { slug: string } }) => {
    const headersList = headers();
    const referer = headersList.get("referer");
    const slug = params.slug;

    const response = await getBlogBySlug(slug);
    const { data } = response?.data;

    const viewcountres = await addViewCountBySlug(slug);

    const res = await getBlogs();
    const allBlogs = res?.data?.data;

    const initialNewBlogs = allBlogs
        ?.sort(
            (a: any, b: any) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .filter((el: any, i: any) => i >= 0 && i < 3);

    return (
        <>
            <BlogDetails initialBlog={data} initialNewBlogs={initialNewBlogs} />
        </>
    );
};

export default BlogDetail;
