import React from "react";
import VideoCard from "./VideoCard";

interface Video {
  title: string;
  videoUrl: string;
}

interface VideoGridProps {
  videos: Video[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  return (
    <section className="bg-[#01233c] text-white py-16">
      <div className="container mx-auto px-8 lg:px-16 pb-28 max-w-[100%]">
        <h2 className="text-5xl font-bold text-center mb-16">
          Introductory Videos
        </h2>
        <div className="grid gap-20 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {videos.map((video, index) => (
            <VideoCard
              key={index}
              title={video.title || `Video ${index + 1}`}
              // @ts-expect-error
              videoUrl={video}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGrid;
