import React from "react";
import "@fontsource/alfa-slab-one";
import Image from "next/image";
import Link from "next/link";

function NotFound() {
  return (
    <div className='flex flex-col items-center mb-10'>
      <Image src='/404.gif' alt='' height={100} width={100} className='h-[90vh] w-full' loading="lazy"/>
      <Link href='/'> <button className='text-xl text-gray-200 pt-3 pb-3 text-center w-[200px] bg-[#FFCB42] rounded-md shadow-lg'>Back to Home</button></Link>
    </div>
  );
}

export default NotFound;
