"use client";

import { useEffect, useState } from "react";
import { getCourseBySlug } from "@/app/services/course.service";
import { Lesson, SubTopic } from "@/app/utils/types";
import BootcampCourse from "./BootcampCourse";
import CourseDetails from "./CourseDetails";
import Loader from "@/app/loading";

const Page = ({ params }: { params: { slug: string } }) => {
  const slug: String = params.slug;
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getCourseBySlug(slug);
        setCourse(response?.data?.course);
      } catch (error) {
        console.error("Failed to fetch course data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen"><Loader /></div>;
  }

  const activeSubtopic: SubTopic = course?.subTopics[0];
  const activeLesson: Lesson = course?.subTopics[0]?.lessons[0];

  return (
    <div className="min-h-screen">
      {course?.category?.name === "Bootcamp" ? (
        <BootcampCourse course={course} />
      ) : (
        <CourseDetails
          initialCourse={course}
          initialActiveSubtopic={activeSubtopic}
          initialActiveLesson={activeLesson}
        />
      )}
    </div>
  );
};

export default Page;
