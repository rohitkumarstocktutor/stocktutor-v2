import React from 'react';
import styles from './CourseDetails.module.css';

interface CourseLayoutProps {
  heading: string;
  videoSrc: string;
}

const CourseLayout: React.FC<CourseLayoutProps> = ({ heading, videoSrc }) => {
  return (
    <div className={styles.courseLayout}>
      <h1 className={styles.heading}>{heading}</h1>
      
      <div className={styles.videoWrapper}>
        <iframe
          src={videoSrc}
          title="Course Video"
          className={styles.video}
          allowFullScreen
        ></iframe>
      </div>
      
      <div className={styles.courseDetails}>
        <div className={styles.aboutCourse}>
          <h2>About Course</h2>
          <p>
            With Over 18 yrs of experience, Sachin Birla specializes in stock market trading and training, 
            helping individuals understand the complex structure of financial markets. His expertise includes 
            Derivatives Training, Options strategies, Risk and Capital Management, and fundamental analysis of stocks.
          </p>
        </div>
        <div className={styles.courseInfo}>
          <p className={styles.courseInfoText}>
            4 HRS<br />
            HINDI<br />
            BEGINNER
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseLayout;
