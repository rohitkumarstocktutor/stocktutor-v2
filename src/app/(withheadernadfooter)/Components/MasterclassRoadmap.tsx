"use client"
import React, { useEffect, useRef, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

interface TimelineStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlightTitle: string;
  highlightContent: string;
}

const steps: TimelineStep[] = [
  {
    number: '01.',
    title: 'Complete the Application Online',
    description: 'Essential Documents and video essay submission',
    icon: <FaCheckCircle />,
    highlightTitle: 'Requirements',
    highlightContent: `
      - School Marksheet of Class X and XII.
      - Provisional Marksheet of Class XII (if available).
      - Certificate of Achievements (co-curricular/extra-curricular).
      Video Essay: 
      - Create a video no longer than two minutes in duration.
    `,
  },
  {
    number: '02.',
    title: 'Shortlist and Scholarship Test',
    description: 'Online scholarship test',
    icon: <FaCheckCircle />,
    highlightTitle: 'About the Online Scholarship Test',
    highlightContent: `
      Test consists of questions on data analysis, numerical ability, and logical reasoning.
    `,
  },
  {
    number: '03.',
    title: 'Schedule In-Person Business Simulation & Interview',
    description: 'Role-play as CEO and group discussions.',
    icon: <FaCheckCircle />,
    highlightTitle: 'About Business Interview and Simulation',
    highlightContent: `
      Role-play as a CEO facing business challenges, with a group discussion.
    `,
  },
  {
    number: '04.',
    title: 'Admission Decision',
    description: 'Status of evaluation',
    icon: <FaCheckCircle />,
    highlightTitle: 'Status of Evaluation',
    highlightContent: `
      Accepted: Receive admission details.
      Waitlisted: Reviewed later.
    `,
  },
];

const ScrollLineComponent: React.FC = () => {
  const [lineHeight, setLineHeight] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (lineRef.current) {
        const { top, bottom, height } = lineRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Calculate percentage of visible line based on scroll position
        if (top < windowHeight && bottom > 0) {
          const visibleHeight = Math.min(height, windowHeight - top);
          const percentage = (visibleHeight / height) * 100;
          setLineHeight(percentage);
        } else if (top >= windowHeight) {
          setLineHeight(0);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative flex flex-col items-center space-y-16">
      {/* Vertical line */}
      <div className="relative w-[2px] h-full bg-gray-300" ref={lineRef}>
        <div
          className="absolute w-full bg-yellow-500"
          style={{ height: `${lineHeight}%` }}
        />
      </div>

      {steps.map((step, index) => (
        <div
          key={index}
          className="relative flex flex-col lg:flex-row items-start lg:items-center w-full"
        >
          {/* Left Section (Number and Title) */}
          <div className="lg:w-1/4 mb-4 lg:mb-0 flex flex-col items-start lg:items-end">
            <span className="text-2xl font-bold text-yellow-500">{step.number}</span>
            <h2 className="text-xl font-semibold">{step.title}</h2>
          </div>

          {/* Central Line and Icon */}
          <div className="relative w-1 h-auto flex flex-col items-center">
            <div className="relative z-10 bg-white p-2 rounded-full border border-gray-300 shadow-lg">
              {step.icon}
            </div>
          </div>

          {/* Right Section (Description and Highlighted Content) */}
          <div className="lg:w-3/4 ml-8 p-4 bg-gray-100 rounded-md shadow-md">
            <p className="text-sm text-gray-500 mb-2">{step.description}</p>
            <div className="bg-black text-white p-4 rounded-lg">
              <h3 className="font-bold mb-2">{step.highlightTitle}</h3>
              <p className="text-sm whitespace-pre-line">{step.highlightContent}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScrollLineComponent;


