"use client";
import React, { useEffect, useRef, useState } from "react";
import CourseEnrollmentPopup from "./ProtectedPopup";
import { useSession } from 'next-auth/react';
import { useRouter } from "next/navigation"

interface VimeoPlayerProps {
    url: string;
    videoId: string;
    slug: string;
}

const ProtectedPlayer: React.FC<VimeoPlayerProps> = ({ url, videoId, slug }) => {
    const iframeRef = useRef<HTMLIFrameElement | null>(null);
    const [hasLogged20Percent, setHasLogged20Percent] = React.useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadVimeoPlayerAPI = async () => {
            if (iframeRef.current) {
                const player = new (await import("@vimeo/player")).default(iframeRef.current);

                let duration = 0;
                try {
                    duration = await player.getDuration();
                } catch (error) {
                    console.error("Error retrieving video duration:", error);
                }

                player.on("loaded", () => {
                    setIsLoading(false);
                });

                player.on("timeupdate", (data) => {
                    const currentTime = data.seconds;

                    if (!hasLogged20Percent && currentTime >= duration * 0.2) {
                        console.log("User has watched more than 30% of the video!");
                        setHasLogged20Percent(true);
                        player.pause().then(() => {
                        }).catch((error) => {
                            console.error("Error pausing the video:", error);
                        });
                    }
                });
            }
        };

        loadVimeoPlayerAPI();
    }, [hasLogged20Percent]);

    return (
        <div className="relative h-full w-full">
            {isLoading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black">
                    <div className="loader border-t-4 border-b-4 border-yellow-400 rounded-full w-16 h-16 animate-spin"></div>
                </div>
            )}

            <iframe
                className={`w-full h-full ${hasLogged20Percent ? "blur-md" : ""} ${isLoading ? "hidden" : ""}`}
                ref={iframeRef}
                src={`${url}/${videoId}?enablejsapi=1`}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                title="Vimeo Video"
                allowFullScreen
            ></iframe>

            {hasLogged20Percent && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <CourseEnrollmentPopup slug={slug} />
                </div>
            )}
        </div>
    );
};

export default ProtectedPlayer;
