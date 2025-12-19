'use client';
import React, { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import "@fontsource/poppins";
import "@fontsource/alfa-slab-one";

interface ListItem {
    id: number;
    title: string;
    content: string;
}

const items: ListItem[] = [
    { id: 1, title: "What is Stock Tutor and how can it help me?", content: "Stock Tutor is an online stock trading course that offers a personalised learning experience for beginners and experienced traders, providing expert guidance and practical insights into the stock market. This approach helps to develop confidence and knowledge for informed investment decisions, ensuring a smoother transition into trading complexities." },
    { id: 2, title: "How many years of experience does a Stock Tutor have in stock trading?", content: "Stock Tutor's team collectively brings over 20+ years of hands-on experience in stock trading, and experienced mentors offer up-to-date stock trading knowledge. With a deep understanding of market cycles and trends, they provide tailored guidance. By learning from seasoned professionals, traders can gain practical strategies and real-world insights, empowering them to trade confidently and accurately." },
    { id: 3, title: "Does Stock Tutor offer extra certification courses?", content: "Stock Tutor offers specialised certification courses in stock trading, including technical analysis, risk management, and options trading. These courses also provide advanced strategies and insights, enhancing trading expertise and credentials. " },
    { id: 4, title: "What courses are provided by the stock tutor and how is it different from other stock trading courses?", content: "Stock Tutor offers courses for beginners and experienced traders, covering topics like stock market basics, technical analysis, risk management, options trading, and portfolio management. The company's personalised learning approach, with expert mentors and interactive tools, helps students apply their knowledge in real time. This comprehensive and customised learning experience equips traders with strategies suited to their trading style, enhancing their market understanding and confidence." },
    { id: 5, title: 'Do I get the certificate after completing the course?', content: "Yes, Upon completing our courses, you will receive a Stock Tutor certification, a credential showcasing your expertise in stock trading. This certification enhances your resume and community recognition and validates your knowledge, boosting your credibility as a trader." },
];

const FaqSection: React.FC = () => {
    const [openId, setOpenId] = useState<number | null>(1);
    const [animationClass, setAnimationClass] = useState<string[]>([]);
    const [key, setKey] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    const toggle = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Array.from(ref.current?.children || []).indexOf(entry.target as HTMLDivElement);
                        setAnimationClass((prev) => {
                            const newClass = [...prev];
                            newClass[index] = styles.animate; // Apply animation class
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
            setAnimationClass([]); // Reset animation classes
            Array.from(elements).forEach((element) => observer.observe(element));
        }

        return () => {
            if (elements) {
                Array.from(elements).forEach((element) => observer.unobserve(element));
            }
        };
    }, [key]); // Dependency on `key` to re-trigger animations

    useEffect(() => {
        // Reset the key to remount the component
        setKey((prevKey) => prevKey + 1);
    }, []);

    return (
        <div className={styles.main}>
            <h1 className={styles.heading}>FREQUENTLY <br /> ASKED QUESTIONS</h1>
            <div className={styles.collapsibleList} ref={ref} key={key}>
                {items.map((item, index) => (
                    <div
                        key={item.id}
                        className={`${styles.item} ${openId === item.id ? styles.open : styles.closed} ${animationClass[index] || ''}`}
                    >
                        <div
                            className={`${styles.header} ${openId === item.id ? styles.openHeader : styles.closedHeader}`}
                            onClick={() => toggle(item.id)}
                        >
                            <span className={styles.number}>{item.id < 10 ? `0${item.id}` : item.id}</span>
                            <span className={styles.title}>{item.title}</span>
                            <button className={styles.toggleButton}>
                                {openId === item.id ? '-' : '+'}
                            </button>
                        </div>
                        {openId === item.id && <div className={styles.content}>{item.content}</div>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FaqSection;
