import React from "react";

interface VideoCardProps {
  title: string;
  videoUrl: string;
}

const VideoCard: React.FC<VideoCardProps> = ({ title, videoUrl }) => {

  console.log(videoUrl, "thisisvideourl")
  return (
    <div className="p-4 bg-white shadow-lg rounded-xl text-[#01233c] transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
        <iframe id="ytplayer"  
          src={videoUrl}
          // @ts-ignore
          allowfullscreen>
            </iframe>
      </div>
      <p className="mt-3 text-center text-lg">{title}</p>
    </div>
  );
};

export default VideoCard;
