import React from 'react';
// import styles from './Testimonial.css'
import styles from './page.module.css';
import Image from 'next/image';

const TornTestimonial: React.FC = () => {
    return (
        <div className={styles.mainbox}>
            <section className={styles.missionSection}>
                <div className={styles.textContainer}>
                    <h1 className={styles.title}>MISSION 1 CRORE HAPPY TRADERS</h1>
                    <p className={styles.description}>
                        StockTutor&apos;s Vision is to build a community of 1 crore profitable traders, transforming financial futures with expert education and proven trading strategies.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.statItem}><strong>12k+ <br/>Students enrolled</strong> </div>
                        <div className={styles.statItem}><strong>28k+ <br/> Trading Community</strong> </div>
                        <div className={styles.statItem}><strong>12+ <br />Certified Courses</strong></div>
                        <div className={styles.statItem}><strong>6+ <br />Expert Trainers</strong></div>
                    </div>
                </div>
                <div className={styles.videoWrapper}>
                    <video src="/video.webp"></video>
                </div>
            </section>

            <section className={styles.benefitsSection}>
                <div className={styles.imagesContainer}>
                    <Image height={1080} width={1920} src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/gridimg.png" alt="Certification Event" className={styles.image} /> {/* Replace with your images */}
                </div>
                <div>
                    <h2 className={styles.benefitsTitle}>BENEFITS WE <br /> ARE OFFERING</h2>
                    <p className={styles.benefitsDescription}>
                        StockTutor`&apos;`s Benefits offer expert guidance, practical trading strategies, financial independence, live market analysis, and a supportive trading community.
                    </p>
                    <div className={styles.benefitsList}>
                        <div>
                            <div><strong>BSE Certificate</strong></div>
                            <div><strong>Live Trading Session</strong></div>
                        </div>
                        <div>
                            <div><strong>Community</strong></div>
                            <div><strong>Recordings support</strong></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TornTestimonial;
