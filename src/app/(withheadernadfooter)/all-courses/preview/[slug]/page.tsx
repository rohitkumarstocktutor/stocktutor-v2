"use client";
import ProtectedPlayer from '@/app/(withheadernadfooter)/Components/VimeoPlayer/ProtectedPlayer';
import { getCourseBySlug } from '@/app/services/course.service';
import { useParams } from 'next/navigation';
import Image from "next/image"
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation"
import { useSession } from 'next-auth/react';


export default function Page() {
    const params: any = useParams();
    const [course, setCourse] = useState<any>(null);
    const navigate = useRouter()
    const session = useSession()


    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getCourseBySlug(params.slug);
                const courseData = data.data.course;
                setCourse(courseData);
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();
    }, [params.slug]);


    const handleClick = async () => {

        const redirect_url =
            session?.status == "authenticated"
                ? `/all-courses/${params.slug}/Checkout/${params.slug}`
                : `/Signin?callbackUrl=/all-courses/${params.slug}/Checkout/${params.slug}`;

        navigate.push(redirect_url)

    }

    if (!course) {
        return <div className="min-h-screen flex flex-col items-center justify-center text-center text-white">
            <div className="p-8  rounded-lg max-w-md w-full">
                <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
                <p className="text-gray-400 mb-6">
                    Sorry, the course you are looking for does not exist or has been removed. Please check our available courses.
                </p>
                <button
                    onClick={() => navigate.push("/all-courses")}
                    className="bg-yellow-400 text-blue-900 font-bold py-2 px-4 rounded-md transition-all duration-300 hover:bg-yellow-500 hover:scale-105"
                >
                    Back to Courses
                </button>
            </div>
        </div>;
    }
    return (
        <div className="lg:mt-[10%] md:mt-[15%] mt-[25%] text-white  ml-auto mr-auto">
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="relative order-1 lg:order-2 lg:w-1/2">
                    <ProtectedPlayer
                        url={course?.subTopics[0]?.lessons[0]?.files?.file || `https://player.vimeo.com/video/906291886?badge=0&autopause=0&player_id=0&app_id=58479`}
                        videoId={course?.videoId || ""}
                        slug={params.slug}
                    />
                </div>
                <div className="lg:p-12 md:p-10 p-5 order-2 lg:order-1 lg:w-1/2">
                    <h1 className="text-4xl font-bold mb-6">{course?.title}</h1>
                    <p className="text-lg ">{course?.summary}</p>
                    <div>
                        <div className="mt-6">
                            <h1 className="flex flex-col sm:flex-row items-start sm:items-center text-left">
                                <span className="font-bold text-lg sm:text-xl mr-0 sm:mr-2">5.0</span>
                                <span className="text-yellow-400 text-lg sm:text-xl mr-0 sm:mr-1">★★★★★</span>
                                <span className="text-gray-400 text-sm sm:text-base mt-1 sm:mt-0">
                                    (567+ Reviews) · 12,458+ Enrollments
                                </span>
                            </h1>


                            <div className="mt-6 flex items-center p-4 rounded-lg">
                                <Image
                                    alt="Tutor image"
                                    priority
                                    src={course?.tutor.image || "/default-tutor-image.jpg"}
                                    height={40}
                                    width={40}
                                    className="rounded-full"
                                />
                                <div className="ml-4">
                                    <h1 className="text-white font-semibold text-md">{course?.tutor.name || "Tutor Name"}</h1>
                                    <h1 className="text-gray-400 text-sm">{course?.tutor.qualification || "Tutor Qualification"}</h1>
                                </div>
                            </div>

                            <div className="pt-5">
                                <button onClick={handleClick} className="bg-yellow-400 text-sm p-3 w-full max-w-[80%] rounded-md text-blue-900 font-bold transition-all duration-300 hover:bg-yellow-500 hover:scale-105">
                                    Enroll Now
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
