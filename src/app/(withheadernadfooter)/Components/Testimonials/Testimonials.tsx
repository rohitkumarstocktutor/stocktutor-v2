'use client'
import React, { useEffect, useRef, useState } from "react";
import "tailwindcss/tailwind.css";
import styles from './Testimonials.module.css'; 
import Image from "next/image";

interface Testimonial {
  name: string;
  id: number;
  text: string;
  backgroundColor: string;
  colSpan?: string;
  rowSpan?: string;
  testImage:string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name:'Anand Mehra',
    text: "The BSE Certified Masterclass was a game-changer for me. The combination of live sessions and expert-led content helped me achieve financial independence through stock trading.",
    backgroundColor: "bg-gradient-yellow",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-2",
    testImage:'https://img.freepik.com/free-photo/bohemian-man-with-his-arms-crossed_1368-3542.jpg?t=st=1726737539~exp=1726741139~hmac=c7164141e9dc85b0f0b3f1a21df0fe0d77083b0345d8645536b13249eea0f38b&w=740'
  },
  {
    id: 2,
    name:'Sushil Singh',
    text: "StockTutor has completely transformed my approach to trading. I feel much more confident in my trading strategies now.",
    backgroundColor: "bg-gradient-purple",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-1",
    testImage:'https://img.freepik.com/premium-vector/portrate40_1236399-3263.jpg?w=996'
  },
  {
    id: 3,
    name:'Hardik Saxena',
    text: "StockTutor has been a transformative experience for my trading journey. The in-depth courses and expert-led live sessions helped me grasp complex market concepts with ease. Their practical approach completely changed my trading style, making me more disciplined and confident in my strategies. I now approach the stock market with a well-rounded understanding, and my performance has significantly improved. StockTutor has truly elevated my trading skills to the next level.",
    backgroundColor: "bg-gradient-green",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-3",
    testImage:'https://img.freepik.com/free-photo/handsome-confident-smiling-man-with-hands-crossed-chest_176420-18743.jpg?t=st=1726737578~exp=1726741178~hmac=9c96116b57f765fc180a24ebc297e4ef660e9ee604b55b12b1ae4f93ed029adb&w=996'
  },
  {
    id: 4,
    name:'Mohit Chaturvedi',
    text: "This is by far the best educational platform for stock trading I've come across. StockTutor offers a perfect blend of theoretical knowledge and practical application, helping me become a more disciplined and profitable trader.",
    backgroundColor: "bg-gradient-cyan",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-2",
    testImage:'https://img.freepik.com/premium-photo/man-with-beard-shirt-that-says-he-is-smiling_1249303-8760.jpg?w=360'
  },
  {
    id: 5,
    name:'Robin Eyier',
    text: "What I love about StockTutor is the clear and concise teaching style. The lessons are well-structured, and the live Q&A sessions provide valuable insights. I feel much more confident in my trading decisions now.",
    backgroundColor: "bg-gradient-red",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-1",
    testImage:'https://img.freepik.com/free-photo/handsome-handsome-guy-posing-against-white-wall_176420-32958.jpg?t=st=1726737617~exp=1726741217~hmac=ebfad9838c7e9188be907f002ecd55847ddc48b649a07a9c4bbe3ea3fcd9cc15&w=996'
  },
];

const Testimonials: React.FC = () => {
  const [animationClass, setAnimationClass] = useState<string[]>([]);
  const [key, setKey] = useState(0);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(ref.current?.children || []).indexOf(entry.target as HTMLDivElement);
            setAnimationClass((prev) => {
              const newClass = [...prev];
              newClass[index] = index % 2 === 0 ? styles['slide-left'] : styles['slide-right'];
              return newClass;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    const elements = ref.current?.children;
    if (elements) {
      setAnimationClass([]); 
      Array.from(elements).forEach((element) => observer.observe(element));
    }

    return () => {
      if (elements) {
        Array.from(elements).forEach((element) => observer.unobserve(element));
      }
    };
  }, [key]); 

  useEffect(() => {
    setKey((prevKey) => prevKey + 1);
  }, []);

  return (
    <div className="px-4 sm:px-8 lg:px-16 py-12 sm:py-12 md:py-16 lg:py-24 bg-[#01233C] text-center lg:text-left">
      <h1
        className="text-[6vh] xs:text-[6vh] sm:text-[8vh] md:text-8xl lg:text-[18vh] sm:font-light text-[rgba(199,197,197,0.22)] mb-8 lg:mb-16 text-center lg:text-left"
        style={{ fontFamily: "Alfa Slab One", fontWeight: 400, textAlign: 'center' }}
      >
        ALUMNI
      </h1>
      <div
        className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
        style={{ maxWidth: '90%', margin: 'auto' }}
        ref={ref}
        key={key}
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`p-4 sm:p-4 md:p-6 lg:p-8 rounded-2xl text-white ${testimonial.backgroundColor} ${testimonial.colSpan} ${testimonial.rowSpan} ${animationClass[index] || ''}`}
            style={{ fontFamily: "Inter", minHeight: 'auto' }} 
          >
            <p className="font-poppins text-sm sm:text-md md:text-xl lg:text-xl">{testimonial.text}</p>
            <div className="flex items-center space-x-4 justify-end">
              <span>~{testimonial.name}</span>
              <Image src={testimonial.testImage} height={1080} width={1920} alt="" className="h-10 w-10 object-cover rounded-full"/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
