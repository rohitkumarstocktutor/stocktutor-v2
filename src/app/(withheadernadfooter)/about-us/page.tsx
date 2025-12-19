import React, { Suspense } from "react";
import "@fontsource/alfa-slab-one";
import Image from "next/image";
import FaqSection from "../Components/Faq/page";
import News from "../Components/News/News";
import Blogs from "../Components/Blogs/Blogs";
import { Metadata } from "next";

function AboutUsPage() {
  return (
    <>
      <title>About Us - StockTutor | Your Guide to Stock Market Success</title>
      <link
        rel="canonical"
        href="https://stocktutor.com/about-us"
        key="canonical"
      />
      <meta
        name="description"
        content="Learn about StockTutor mission, values, and dedication to providing top-notch stock market education. Discover how we help traders and investors achieve success in the stock market."
      ></meta>

      <div className="min-h-screen pt-[120px] ">
        <Suspense fallback={<p>Loading feed...</p>}>
          {/* Title Section */}
          <h3
            className="text-center mb-8 text-4xl md:text-6xl lg:text-8xl text-white opacity-[25%]"
            style={{ fontFamily: "alfa slab one" }}
          >
            About Us
          </h3>

          {/* About Us Text and Image */}
          <div className="flex flex-col md:flex-row justify-around items-center space-y-10 md:space-y-0 md:p-10 lg:p-10">
            <p className="w-full md:w-[600px] text-lg md:text-md text-[whitesmoke] text-pretty p-6 md:text-justify">
              <span
                className="text-[#FFCB42] text-2xl md:text-3xl"
                style={{ fontFamily: "alfa slab one" }}
              >
                StockTutor{" "}
              </span>
              is a leading online stock market trading platform that provides a
              personalised learning and comprehensive training experience for
              beginners and experienced traders, providing expert guidance and
              practical insights into the financial landscape. It bridges the
              gap between theoretical knowledge and practical trading expertise.
              With a wide array catering to various skill levels, it embodies
              the teaching excellence of trading. It equips students with tools,
              strategies, and insights that can significantly enhance trading
              skills and boost success in the stock market.
            </p>
            <Image
              src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/Team.png"
              alt="StockTutor Team"
              width={1920}
              height={1080}
              className="w-full md:w-[600px] h-auto mt-10 m-6 md:mt-0 rounded-2xl"
              priority
            />
          </div>

          {/* What We Offer Section */}
          <div className="pt-10 md:pt-[100px] flex flex-col items-center">
            <h1
              className="text-3xl md:text-7xl text-white opacity-[25%] text-center"
              style={{ fontFamily: "alfa slab one" }}
            >
              WHAT WE OFFER
            </h1>

            {/* Offering Item 1 */}
            <div className="flex flex-col md:flex-row items-center space-y-10 md:space-y-0 md:space-x-10 mt-10">
              <div className="flex items-center space-x-4 md:space-x-10">
                <Image
                  src="/livemaster.gif"
                  height={100}
                  width={100}
                  alt="Live Master Class"
                  className="h-24 w-24 md:h-64 md:w-64"
                />
                <div className="flex flex-col space-y-2">
                  <h3
                    className="text-xl md:text-2xl text-[#FFCB42]"
                    style={{ fontFamily: "alfa slab one" }}
                  >
                    Live Master Class
                  </h3>
                  <p className="max-w-xs md:max-w-[400px] text-gray-300 text-sm md:text-lg text-justify">
                    Join our interactive live classes and elevate your trading
                    skills with expert guidance. Our live sessions offer
                    real-time learning experiences with seasoned traders who
                    provide in-depth insights and hands-on training.
                  </p>
                </div>
              </div>
              <Image
                src="/right.png"
                width={150}
                height={20}
                alt="Arrow"
                className="hidden md:block"
              />
            </div>

            {/* Offering Item 2 */}
            <div className="flex flex-col md:flex-row items-center space-y-10 md:space-y-0 md:space-x-10 mt-10">
              <Image
                src="/left.png"
                width={150}
                height={20}
                alt="Arrow"
                className="hidden md:block"
              />
              <div className="flex items-center space-x-4 md:space-x-10">
                <Image
                  src="/virtual.gif"
                  height={100}
                  width={100}
                  alt="Virtual Trading"
                  className="h-24 w-24 md:h-64 md:w-64"
                />
                <div className="flex flex-col space-y-2">
                  <h3
                    className="text-xl md:text-2xl text-[#FFCB42]"
                    style={{ fontFamily: "alfa slab one" }}
                  >
                    Virtual Trading
                  </h3>
                  <p className="max-w-xs md:max-w-[400px] text-gray-300 text-sm md:text-lg text-justify">
                    Practice trading in a risk-free virtual environment with real market data.
                  </p>
                </div>
              </div>
            </div>

            {/* Offering Item 3 */}
            <div className="flex flex-col md:flex-row items-center space-y-10 md:space-y-0 md:space-x-10 mt-10">
              <div className="flex items-center space-x-4 md:space-x-10">
                <Image
                  src="/recorded.gif"
                  height={100}
                  width={100}
                  alt="Recorded Lectures"
                  className="h-24 w-24 md:h-64 md:w-64"
                />
                <div className="flex flex-col space-y-2">
                  <h3
                    className="text-xl md:text-2xl text-[#FFCB42]"
                    style={{ fontFamily: "alfa slab one" }}
                  >
                    Recorded Lectures
                  </h3>
                  <p className="max-w-xs md:max-w-[400px] text-gray-300 text-sm md:text-lg text-justify">
                    Access our library of recorded lectures and learn at your
                    own pace.
                  </p>
                </div>
              </div>
              <Image
                src="/right.png"
                width={150}
                height={20}
                alt="Arrow"
                className="hidden md:block"
              />
            </div>

            {/* Offering Item 4 */}
            <div className="flex flex-col md:flex-row items-center space-y-10 md:space-y-0 md:space-x-10 mt-10">
              <div className="flex items-center space-x-4 md:space-x-10">
                <Image
                  src="/community.gif"
                  height={100}
                  width={100}
                  alt="Worldwide Community"
                  className="h-24 w-24 md:h-64 md:w-64"
                />
                <div className="flex flex-col space-y-2">
                  <h3
                    className="text-xl md:text-2xl text-[#FFCB42]"
                    style={{ fontFamily: "alfa slab one" }}
                  >
                    Worldwide Community
                  </h3>
                  <p className="max-w-xs md:max-w-[400px] text-gray-300 text-sm md:text-lg">
                    Join our worldwide community of traders and learners.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* News, Blogs, and FAQ Sections */}
          <div className="mt-20">
            <News />
          </div>
          <div className="mt-10">
            <Blogs />
          </div>
          <div className="mt-10">
            <FaqSection />
          </div>
        </Suspense>
      </div>
    </>
  );
}

export default AboutUsPage;
