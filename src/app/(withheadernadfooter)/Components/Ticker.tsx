import React from 'react'
import Image from 'next/image'

function Tickertape() {
  return (
    <div className='mt-16 sm:mt-16 md:mt-20 lg:mt-24'>
      <Image 
        src='https://st-staticimg.s3.ap-south-1.amazonaws.com/Ticker+Animations.gif' 
        width={1920} 
        height={1080} 
        style={{width: '100%', height: 'auto'}} // Maintain aspect ratio
        className="w-full h-[28vh] sm:h-[28vh] md:h-[30vh] lg:h-[35vh] xl:h-[40vh] object-cover"
        alt='Ticker'
      />
    </div>
  )
}

export default Tickertape
