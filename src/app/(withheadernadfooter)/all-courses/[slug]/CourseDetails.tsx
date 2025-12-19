"use client";
import React, { useState, useEffect } from "react";
import styles from "./page.module.css";
import "@fontsource/alfa-slab-one";
import { CiLock } from "react-icons/ci";
import {
  ACTIVITY_TYPE,
  PURCHASE_COURSE_TYPE,
} from "@/app/constants/constants.common";
import { MdOutlineOndemandVideo } from "react-icons/md";

import Image from "next/image";
import "@fontsource/poppins";
import FaqSection from "../../Components/Faq/page";
import { ICourse, Lesson, SubTopic } from "@/app/utils/types";
import VimeoPlayer from "../../Components/VimeoPlayer/VimeoPlayer";
import Testimonials from "../../Components/Testimonials/Testimonials";
import { addActivity } from "@/app/services/activity.service";
import { url } from "@/app/services/url";
import { checkPurchase } from "@/app/services/course.service";
import Aos from "aos";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";

const CourseDetails = ({
  initialCourse,
  initialActiveSubtopic,
  initialActiveLesson,
}: any) => {
  const navigate = useRouter();
  const session = useSession();

  const [course, setCourse] = useState<ICourse>(initialCourse);
  const [activeSubtopic, setActiveSubtopic] = useState<SubTopic>(
    initialActiveSubtopic
  );
  const [activeLesson, setActiveLesson] = useState<Lesson>(initialActiveLesson);
  const [purchased, setPurchased] = useState<boolean>(false);
  const [vimeoUrl, setVimeoUrl] = useState<any | undefined>(
    activeLesson?.files.file
  );
  const [videoId, setVideoId] = useState<any | undefined>(activeLesson?._id);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const courseId = initialCourse?._id;

  useEffect(() => {
    Aos.init();
  }, []);

  const checkUserPurchaseCourse = async () => {
    try {
      if (course?.isFree == true) {
        setPurchased(true);
      } else {
        const res = await checkPurchase(courseId, session);
        if (res?.data) {
          setPurchased(res.data.access);
        }
      }
    } catch (error) {
      console.log(error, "ERROR IN COURSE DETAIL PAGE");
    }
  };

  useEffect(() => {
    checkUserPurchaseCourse();
  }, [session?.status]);

  const accessCheck = (id: string) => {
    let access = false;

    if (purchased) {
      access = true;
    } else {
      access = course?.subTopics[0].lessons[0]._id === id;
    }
    return access;
  };

  const handleSubtopicClick = (id: string, i: number) => {
    setActiveSubtopic(
      course?.subTopics?.filter((topic) => topic?._id === id)[0]
    );
  };

  const handleLessonClick = async (leson: Lesson) => {
    try {
      let obj = {
        acitivityType: ACTIVITY_TYPE.COURSE,
        courseId,
        lesson: leson?.title,
        subtopic: activeSubtopic?.title,
      };
      setVimeoUrl(leson?.files.file);
      setVideoId(leson._id);
      setActiveLesson(leson);
      if (!accessCheck(leson?._id)) {
        handleShow();
      } else {
        postActivity(obj);
      }
    } catch (error) {
      console.log(error, "Error in handleLessonClick and addActivity.");
    }
  };

  const handleFileClick = (leson: Lesson) => {
    try {
      let obj = {
        acitivityType: ACTIVITY_TYPE.COURSE,
        courseId,
        lesson: activeLesson?.title,
        subtopic: activeSubtopic?.title,
      };
      postActivity(obj);
      if (purchased) {
        if (window.confirm("Do you want to open the file in a new tab ?")) {
          window.open(`${url}/uploads/${leson?.files?.file}`, "_blank");
        }
      }
    } catch (error) {
      console.log(error, "error in handleFileClick");
    }
  };

  const redirect_url =
    session?.status == "authenticated"
      ? `/all-courses/${course?.slug}/Checkout/${course?.slug}`
      : `/Signin?callbackUrl=/all-courses/${initialCourse?.slug}`;

  const postActivity = async (obj: any) => {
    try {
      if (purchased) {
        const response = await addActivity(obj, session);
      } else {
      }
    } catch (error) {
      console.log(error, "error  in addActivity");
    }
  };

  useEffect(() => {
    let obj = {
      acitivityType: ACTIVITY_TYPE.COURSE,
      courseId,
      lesson: activeLesson?.title,
      subtopic: activeSubtopic?.title,
    };
    postActivity(obj);
  }, [purchased, courseId]);

  useEffect(() => {}, [activeLesson]);

  const offerPercentage = () => {
    let offerPercentage = 0;

    if (!course) {
      return null;
    }

    if (course?.mrp && course?.price) {
      offerPercentage = Math.round(
        ((course?.mrp - course?.price) / course?.mrp) * 100
      );
    }

    return offerPercentage;
  };

  return (
    <>
      <div className={styles.coursePage}>
        <h1 className={styles.title}>{course?.title}</h1>
        <div className={styles.container}>
          <div id="player" className={styles.playerWrapper}>
            <VimeoPlayer url={vimeoUrl} videoId={videoId} courseId={courseId} />
          </div>
          <div id="sidebar" className={styles.sidebar}>
            <div>
              <div className={styles.filterSection}>
                <h1 className="text-xl  text-white  text-center">Subtopics</h1>
                <div className={styles.filterHeader}>
                  <ul className="flex flex-col gap-4 w-full">
                    {course?.subTopics.map((topic, i) => {
                      // Check if the current subtopic is the first one
                      const isFirstSubtopic = i === 0;

                      return (
                        <li
                          key={topic?._id}
                          onClick={() => {
                            // Allow access to the first subtopic or if the course is purchased
                            if (purchased || isFirstSubtopic) {
                              handleSubtopicClick(topic?._id, i);
                            }
                          }}
                          className={`cursor-pointer transition-all lg:p-2 md:p-2 p-1 rounded-lg shadow-md
          ${
            activeSubtopic?._id === topic?._id
              ? "bg-[#01233c] text-gray-100 border border-blue-600"
              : "bg-[#01233c] text-gray-100 border border-blue-600 hover:bg-blue-700"
          }
          flex flex-col space-y-2`}
                        >
                          <div className="flex items-center space-x-2">
                            {/* Render lock icon for locked subtopics, or video icon for unlocked */}
                            {!purchased && !isFirstSubtopic ? (
                              <CiLock className="text-xl text-yellow-400" />
                            ) : (
                              <MdOutlineOndemandVideo className="text-xl text-blue-400" />
                            )}

                            <span className="text-sm">{topic?.title}</span>
                          </div>

                          {/* Render lessons when the subtopic is active and either course is purchased or it's the first subtopic */}
                          {activeSubtopic?._id === topic?._id &&
                            (purchased || isFirstSubtopic) && (
                              <ul className="pl-4 space-y-2">
                                {topic?.lessons.map(
                                  (lesson: any, lessonIndex: number) => {
                                    // Check if the current lesson is the first lesson of the first subtopic
                                    const isFirstLesson =
                                      isFirstSubtopic && lessonIndex === 0;

                                    return (
                                      <li
                                        key={lesson?._id}
                                        onClick={() => {
                                          // Allow access to the first lesson of the first subtopic or if the course is purchased
                                          if (purchased || isFirstLesson) {
                                            handleLessonClick(lesson);
                                          }
                                        }}
                                        // style={{border:'2px solid red'}}
                                        className={`flex justify-between items-center text-sm py-1 px-4 rounded-lg border border-[#033d6d] bg-[#033d6d] transition-transform transform hover:scale-105 ${
                                          lesson._id === activeLesson._id
                                            ? "bg-[#ffcb42] scale-105"
                                            : ""
                                        }`}
                                      >
                                        {activeLesson && isFirstLesson ? (
                                          <MdOutlineOndemandVideo className="text-xl text-blue-400" />
                                        ) : (
                                          <CiLock className="text-xl text-yellow-400" />
                                        )}
                                        <span
                                          className={`text-md font-medium ${
                                            lesson._id === activeLesson._id
                                              ? "text-black"
                                              : "text-gray-200"
                                          }`}
                                        >
                                          {lesson?.title}
                                        </span>
                                        {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="green" className="size-4">
                                          <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clip-rule="evenodd" />
                                        </svg> */}
                                      </li>
                                    );
                                  }
                                )}
                              </ul>
                            )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
            <Link
              href={!purchased ? redirect_url : course?.ebook}
              className={styles.priceSection}
            >
              {!purchased ? (
                <button className={styles.enrollButton}>
                  <span>
                    ENROLL <br /> NOW
                  </span>

                  <div className={styles.price}>
                    <span className={styles.discountedPrice}>
                      <div>
                        ({offerPercentage() ? offerPercentage() : "0 "} % OFF)
                      </div>
                    </span>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "5",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <span className={styles.originalPrice}>
                        {course.mrp}/-
                      </span>
                      <span className={styles.OfferedPrice}>
                        {course.price}/-
                      </span>
                    </div>
                  </div>
                </button>
              ) : (
                <Link
                  href={course?.ebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="text-xl font-bold text-white ">
                    Download E-Book ⬇️
                  </div>
                </Link>
              )}
            </Link>
          </div>
        </div>
        <div className={styles.aboutSection}>
          <div>
            <h1 className={styles.about}>About the Course</h1>
            <p className={styles.description}>{course?.summary}</p>
          </div>
          <div className={styles.descriptionbox}>
            <h2 className={styles.aboutduration}>
              {course?.totalDuration.hours} HRS HINDI BEGINNER
            </h2>
          </div>
        </div>
        <div className={styles.tutorSection}>
          <div>
            <Image
              src={course?.tutor.image}
              width={1920}
              height={1080}
              alt=""
              className={styles.tutorImage}
            />
          </div>
          <div className={styles.aboutTutor}>
            <h3 className={styles.tutorName}>{course?.tutor.name}</h3>
            <p className={styles.tutorQualification}>
              {course?.tutor.qualification}
            </p>
            <p className={styles.tutorDetails}>
              With Over 18 yrs of experience, {course?.tutor.name} specialises
              in stock market trading and training,helping individuals
              understand the complex structure of financial markets.{" "}
              {course?.tutor.name} expertise includes Derivatives Training,
              Options strategies,Risk and capital Management, Technical and
              fundamental analysis of stocks
            </p>
          </div>
        </div>
        <Testimonials />
        <FaqSection />
      </div>
    </>
  );
};

export default CourseDetails;
