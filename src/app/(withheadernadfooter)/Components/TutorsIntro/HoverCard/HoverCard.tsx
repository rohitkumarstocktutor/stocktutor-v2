import React, { useEffect, useRef, useState } from "react";
import "./HoverCard.css";
import "@fontsource/alfa-slab-one";
import styled from "styled-components";
//@ts-ignore
import Player from "@vimeo/player"; // Import Vimeo player

const Iframe = styled.iframe`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 20px;
`;

const PlayButton = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.6);;
  border: none;
  border-radius: 50%;
  padding: 15px;
  cursor: pointer;
  font-size: 2.5em;
  color: #ffcb42; /* Change the color to match your theme */
  z-index: 2; /* Ensure it appears above other content */
  transition: transform 0.3s ease, background-color 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translate(-50%, -50%) scale(1.1); /* Scale the button on hover */
    background-color: rgba(255, 255, 255, 1); /* Brighten the background on hover */
  }

  &:active {
    transform: translate(-50%, -50%) scale(0.9); /* Shrink the button slightly on click */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); /* Reduce the shadow on click */
  }
`;

const PlayIcon = styled.svg`
  width: 36px;
  height: 36px;
  fill: white; /* Match the icon color to the button theme */
`;

interface HoverCardProps {
  image: string;
  title: string;
  description: string;
  videoSrc: string;
}

const HoverCard: React.FC<HoverCardProps> = ({
  image,
  title,
  description,
  videoSrc,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<Player | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    if (iframeRef.current && !playerRef.current) {
      playerRef.current = new Player(iframeRef.current); // Initialize Vimeo player
    }

    if (isHovered && playerRef.current) {
      playerRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          playerRef.current?.setVolume(1); // Play with audio
        })
        .catch((error: any) => console.error("Error playing the video:", error));
    } else if (playerRef.current) {
      playerRef.current
        .pause()
        .then(() => {
          setIsPlaying(false);
        })
        .catch((error: any) => console.error("Error pausing the video:", error));
    }
  }, [isHovered]);

  return (
    <div className="hover-card-container">
      <div
        className="card"
        style={{ backgroundImage: `url(${image})` }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {!isHovered && !isPlaying && (
          <PlayButton onClick={() => playerRef.current?.play()}>
            <PlayIcon xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </PlayIcon>
          </PlayButton>
        )}
        {isHovered && (
          <Iframe
            ref={iframeRef} // Reference the iframe element
            src={`${videoSrc}`}
            allow="autoplay; fullscreen; picture-in-picture"
            title="Hover Video"
            style={{ objectFit: "cover" }}
          ></Iframe>
        )}
      </div>
    </div>
  );
};

export default HoverCard;
