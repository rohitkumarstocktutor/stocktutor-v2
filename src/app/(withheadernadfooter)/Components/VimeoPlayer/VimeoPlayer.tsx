import React, { useEffect, useRef, useState } from "react";
import Style from "./page.module.css";

interface VimeoPlayerProps {
  url: string;
  videoId: string;
  courseId: string;
  playPosition?: number;
}

function VimeoPlayer({
  url,
  videoId,
  courseId,
  playPosition = 0,
}: VimeoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isTracked, setIsTracked] = useState(false);
  const [player, setPlayer] = useState<any>(null);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<number>(0);
  const updateInterval = 20 * 1000;
  const minUpdateThreshold = 5;

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    const handleVimeoPlayer = async () => {
      if (!iframeRef.current) return;

      const playerModule = await import("@vimeo/player");
      const player = new playerModule.default(iframeRef.current);

    };

    handleVimeoPlayer();

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isTracked]);

  const updateVideoProgress = async (progress: number, position: number) => {
    try {
      const response = await fetch("/api/video-progress", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          videoId,
          courseId,
          progress,
          lastPosition: position,
        }),
      });

      if (!response.ok) throw new Error("Failed to update progress");
      const data = await response.json();

      if (data.success) {
        console.log("Progress updated:", progress);
      } else {
        console.error("Failed to update progress", data.message);
      }
    } catch (error) {
      console.error("Error updating video progress:", error);
    }
  };

  return (
    <div className={Style.vimeo_iframe_container}>
      <iframe
        className={Style.vimeo_iframe}
        ref={iframeRef}
        src={`${url}?enablejsapi=1`}
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        title="Vimeo Video"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default VimeoPlayer;
