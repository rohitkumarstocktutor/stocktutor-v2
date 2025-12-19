import Image from "next/image";
import { cn } from "@/app/lib/util";
import Skeleton from "react-loading-skeleton";
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";
import { useState } from "react";

interface BentoGridItemProps {
  className?: string;
  name?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: string; // Image source
  icon?: string; // Category or icon text
  titleBgColor?: string; // To match the website's theme
}

export const BentoGridItem: React.FC<BentoGridItemProps> = ({
  className,
  name,
  description,
  header,
  icon,
  titleBgColor = "#203E54",

}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className={cn(
        "relative rounded-xl group hover:shadow-2xl hover:scale-105 transition duration-200 shadow-input dark:shadow-none dark:bg-black flex flex-col justify-between",
        className
      )}
    >
      {/* Image section */}
      <div className="relative w-full h-48 md:h-64 lg:h-80">
        {!imageLoaded && <Skeleton height="100%" width="100%" className="rounded-xl" />}
        {header && (
          <Image
            src={header}
            alt=""
            objectFit="cover"
            className="rounded-xl h-full w-full"
            height={1080}
            width={1920}
            priority
            onLoadingComplete={() => setImageLoaded(true)}
            style={{ display: imageLoaded ? "block" : "none" }}
          />
        )}
      </div>

      {/* Title & Icon Section */}
      <div
        className="absolute bottom-0 left-0 w-full p-4 text-white"
        style={{ backgroundColor: titleBgColor }}
      >
        {icon && <div className="mb-1 text-xs p-1 bg-gray-800 w-fit rounded">{icon}</div>}
        {name && <div className="alfa-slab-one text-lg">{name}</div>}
        {description && <div className="poppins text-sm mt-1">{description}</div>}
      </div>
    </div>
  );
};
