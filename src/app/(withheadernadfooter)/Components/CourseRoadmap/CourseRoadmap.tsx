import Image from "next/image";
import { cn } from "@/app/lib/util";
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";
import { useState } from "react";

interface BentoGridProps {
  className?: string;
  children?: React.ReactNode;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ className, children }) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

interface BentoGridItemProps {
  className?: string;
  name?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: string; 
  icon?: string; 
}

export const BentoGridItem: React.FC<BentoGridItemProps> = ({
  className,
  name,
  description,
  header,
  icon,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  return (
    <div
      className={cn(
        "relative rounded-xl group/bento hover:shadow-2xl hover:scale-105 transition duration-200 shadow-input dark:shadow-none dark:bg-black flex flex-col justify-center align-middle",
        className
      )}
    >
      <div className="relative w-full h-48 md:h-64 lg:h-80">
        {header && (
          <Image
            src={header}
            alt=""
            layout="fill"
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
      <div className="absolute bottom-2 left-2 p-2 flex flex-col text-left text-white  rounded-b-xl">
        {icon && <div className="mb-2 text-xs p-2 bg-[#203E54] w-fit rounded">{icon}</div>}
        {name && <div className="alfa-slab-one text-lg mb-2">{name}</div>}
        {description && <div className="poppins font-normal text-xs">{description}</div>}
      </div>
    </div>
  );
};
