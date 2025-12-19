import React from "react";
import { useRouter } from "next/navigation"
import { useSession } from 'next-auth/react';

const CourseEnrollmentPopup = (slug: any) => {
    const navigate = useRouter()
    const session = useSession()



    const handleClick = async () => {

        const redirect_url =
            session?.status == "authenticated"
                ? `/all-courses/${slug?.slug}/Checkout/${slug?.slug}`
                : `/Signin?callbackUrl=/all-courses/${slug?.slug}/Checkout/${slug?.slug}`;

        navigate.push(redirect_url)

    }

    return (
        <div >
            <div className=" inset-0 z-50 flex items-center justify-center  bg-opacity-50">
                <div className="w-auto max-w-lg rounded-lg p-6 text-white ">
                    <h2 className="text-2xl font-bold text-center">Enroll in the Course</h2>
                    <p className="mt-4 text-center text-gray-300">
                        Unlock the full course content and gain complete access by enrolling now!
                    </p>
                    <div className="mt-6 flex justify-center">
                        <button
                            className="rounded-lg bg-yellow-500 px-6 py-3 text-lg font-semibold text-black shadow hover:bg-yellow-600"
                            onClick={handleClick}
                        >
                            Enroll Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseEnrollmentPopup;
function useNavigation() {
    throw new Error("Function not implemented.");
}

