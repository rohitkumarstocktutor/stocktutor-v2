'use client'
import React, { useState, ReactNode } from 'react';
import styles from './page.module.css';
import Image from 'next/image';

interface TutorData {
    name: string;
    qualification: string;
    details: string;
    image: string;
}

interface CurriculumProps {
    whatWillLearn: any;
    overview: string | TrustedHTML;
    title: ReactNode;
    tutor: any;
    curriculum: Array<string>;
}

const Masterclasstabs = ({ initialCourse }: any) => {
    const [activeTab, setActiveTab] = useState('Overview');
    const [data, setData] = useState<any>(initialCourse);

    const renderContent = () => {
        if (!data) return <p>Loading...</p>;

        switch (activeTab) {
            case 'Overview':
                return (
                    <div className={styles.profileContainer}>
                        <div className={styles.courseInfo}>
                            <h2 className={styles.overviewHeading}>{data?.title}</h2>
                            <p>{data?.summary }</p>
                        </div>
                    </div>
                );
            case 'Curriculum':
                return (
                    <div className={styles.profileContainer}>
                        <div className={styles.timeline}>
                            {data?.whatWillLearn?.map((item: any, index: number) => (
                                <div key={index} className={`${styles.timelineItem} ${index % 2 === 0 ? styles.timelineItemEven : styles.timelineItemOdd}`}>
                                    <div className={styles.timelineDot}></div>
                                    <div className={styles.timelineContent}>
                                        <h6>{item}</h6>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Tutor':
                return (
                    <div className={styles.tutorbox}>
                        <Image src={data.tutor.image} width={300} height={300} alt={data.tutor.name} />
                        <div className={styles.aboutTutor}>
                            <h3 className={styles.tutorName}>{data.tutor.name}</h3>
                            <p className={styles.tutorQualification}>{data.tutor.qualification}</p>
                            <p className={styles.tutorDetails}>{data.tutor.details}</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={styles.tabContainer}>
            <div className={styles.tabHeader}>
                <div className={`${styles.tabItem} ${activeTab === 'Overview' ? styles.tabItemActive : ''}`} onClick={() => setActiveTab('Overview')}>
                    Overview
                </div>
                <div className={`${styles.tabItem} ${activeTab === 'Curriculum' ? styles.tabItemActive : ''}`} onClick={() => setActiveTab('Curriculum')}>
                    Curriculum
                </div>
                <div className={`${styles.tabItem} ${activeTab === 'Tutor' ? styles.tabItemActive : ''}`} onClick={() => setActiveTab('Tutor')}>
                    Tutor
                </div>
            </div>
            <div className={styles.tabContent}>
                {renderContent()}
            </div>
        </div>
    );
};

export default Masterclasstabs;
