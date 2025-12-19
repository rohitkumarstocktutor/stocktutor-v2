import React from "react";
import BlogGrid from "../Components/Blogsgrid/BlogpageGrid";
import styles from "./page.module.css";
import "@fontsource/alfa-slab-one";
import { Metadata } from "next";

function page() {
  return (
    <>
      <title>StockTutor Blog - Insights and Tips on Stock Market Trading</title>
      <link
        rel="canonical"
        href="https://stocktutor.com/blogs"
        key="canonical"
      />
      <meta name="description" content="Stay updated with StockTutor's blog for the latest insights, tips, and strategies on stock market trading. Enhance your investment knowledge with our expert blogs."></meta>

      <div className="min-h-screen mt-20">
        <h3 className={styles.heading}>BLOGS</h3>
        <BlogGrid />
      </div>
    </>
  );
}

export default page;
