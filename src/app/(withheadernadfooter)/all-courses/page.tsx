"use client";
import React, { useState, useEffect } from "react";
import styles from "./page.module.css";
import "@fontsource/alfa-slab-one";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "@fontsource/poppins";
import { getAllCourses } from "../../services/course.service";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { getCategory } from "../../services/category.service";
import Link from "next/link";
import { Metadata } from "next";

// Define the type for a course
interface Course {
  slug: string;
  _id: string;
  title: string;
  summary: string;
  lessons: number;
  duration: string;
  level: string;
  cover: string;
  borderColor: string;
  textColor: string;
  descriptionColor: string;
  buttonBorderColor: string;
  titleGradient: string;
  descriptionGradient: string;
  rating: number;
  tutor: string;
  isFree: boolean;
  category: string;
}

const CoursePage: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>(""); // New state for search term
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [isCoursesLoading, setIsCourseLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [serviceTabs, setServiceTabs] = useState<any[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const fetchAllData = async () => {
      const categoryRes = await getCategory();
      // console.log(categoryRes);
      const categories = categoryRes.data?.data;
      const tabs = categories?.map((category: any, i: any) => ({
        name: category.name,
        id: category._id,
        active: false,
        tab: i + 1,
      }));

      setServiceTabs([
        { name: "All Courses", id: "all", active: true },
        ...tabs,
      ]);

      const courseRes = await getAllCourses();
      setCourses(courseRes);
      console.log(courseRes);
      setFilteredCourses(courseRes);
      setIsCourseLoading(false);
    };
    fetchAllData();
  }, []);

  useEffect(() => {
    AOS.init({
      easing: "ease-out-quad",
      duration: 500,
    });

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 720);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [serviceTabs]);

  const handleTabChange = (tab: any) => {
    setActiveTab(tab.id);

    const updatedTabs = serviceTabs.map((item: any) =>
      item.id === tab.id
        ? { ...item, active: true }
        : { ...item, active: false }
    );
    setServiceTabs(updatedTabs);

    if (tab.id === "all") {
      setFilteredCourses(courses);
      router.push("/all-courses");
    } else {
      const filteredCoursesByCategory = courses.filter(
        (course) => course.category === tab.id
      );
      setFilteredCourses(filteredCoursesByCategory);
      router.push(`/all-courses#${tab.name.toLowerCase()}`);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value); // Update search term state
  };

  const filteredData = filteredCourses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCourseDetails = (slug: string) => {
    setIsCourseLoading(true);
  };

  return (
    <>
      <title>
        All Courses - StockTutor | Comprehensive Stock Market Education
      </title>
      <link
        rel="canonical"
        href="https://stocktutor.com/all-courses"
        key="canonical"
      />
      <meta
        name="description"
        content="Explore all courses offered by StockTutor and enhance your stock market knowledge. From beginner to advanced, find the right course to improve your trading and investment skills."
      ></meta>

      <div className={styles.coursePage}>
        <div className={styles.toptab}>
          <div>
            <h1 className={styles.title}>COURSES</h1>

            {/* ******************** Search Box ***************** */}
            <form
              className="max-w-sm mx-auto xs:mx-auto sm:mx-auto md:mx-auto lg:mx-2 my-2 sm:my-2 md:my-5 lg:my-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <label
                htmlFor="default-search"
                className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
              >
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-3 h-3 md:w-4 md:h-4 lg:w-4 lg:h-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 19l-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                  </svg>
                </div>
                <input
                  type="search"
                  id="default-search"
                  className="block w-full py-0 sm:py-1 md:py-2 lg:py-2 p-2 ps-10 text-gray-900 border border-[#FFCB42] rounded-lg bg-gray-50 focus:ring-[#FFCB42] focus:border-[#FFCB42] dark:bg-gray-700 dark:border-[#FFCB42] dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 placeholder:text-xs placeholder:md:text-[16px] placeholder:lg:text-[16px]"
                  placeholder="Search Courses"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  required
                />
              </div>
            </form>
          </div>

          {isMobile ? (
            <select
              className={styles.dropdown}
              onChange={(e) =>
                handleTabChange(
                  serviceTabs.find((tab) => tab.id === e.target.value)
                )
              }
            >
              {serviceTabs.map((item: any) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          ) : (
            <div className={styles.topbaroption}>
              {serviceTabs.map((item: any) => (
                <button
                  key={item?.id}
                  className={`${styles.tabb} ${
                    activeTab === item.id
                      ? styles["tabb-active"]
                      : styles["tabb-inactive"]
                  }`}
                  onClick={() => handleTabChange(item)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.container}>
          <div className={styles.gridContainer}>
            <div className={styles.cardContainer}>
              {filteredData.map((courses: any) => (
                <div
                  key={courses._id}
                  className={`${styles.card} max-w-fit`}
                  style={{ borderColor: courses.course_theme.color }}
                >
                  <div className="flex flex-col space-y-1">
                    <h2
                      className={styles.cardTitle}
                      style={{
                        color: "transparent",
                        backgroundImage: `linear-gradient(to bottom, ${courses.course_theme.gradient.from} 0%, ${courses.course_theme.gradient.to} 100%)`,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {courses.title}
                    </h2>
                    <p
                      className={styles.cardDescription}
                      style={{
                        color: "white",
                        background: courses.descriptionGradient,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        maxLines: "2",
                      }}
                    >
                      {courses.shortSummary}
                    </p>
                  </div>
                  <div className={styles.cardDetailswithBtn}>
                    <div
                      className={styles.cardDetails}
                      style={{ color: courses.textColor }}
                    >
                      {courses.isFree && (
                        <div className={styles.freeImageContainer}>
                          <Image
                            src="/free.png"
                            alt="Free"
                            width={100}
                            height={20}
                          />
                        </div>
                      )}
                      <Link href={`/all-courses/${courses?.slug}`}>
                        <button
                          className={styles.exploreButton}
                          onClick={() => handleCourseDetails(courses.slug)}
                          style={{
                            border: `2px solid ${courses.course_theme.color}`,
                          }}
                        >
                          Explore <IoMdArrowRoundForward />
                        </button>
                      </Link>
                    </div>
                    <Image
                      src={courses.cover}
                      alt="Course Cover"
                      className={styles.image}
                      height={1080}
                      width={1920}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CoursePage;
