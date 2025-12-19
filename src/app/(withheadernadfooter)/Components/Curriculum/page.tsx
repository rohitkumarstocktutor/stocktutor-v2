"use client";
import React, { useState } from 'react';
import styles from './page.module.css';
import Image from 'next/image';
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";

function MasterclassCurriculum() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');

  const openPopup = (pdfUrl: string) => {
    setPdfUrl(pdfUrl);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setPdfUrl('');
  };

  return (
    <div className='hidden sm:hidden lg:block'>
      <div className={styles.main}>
        {/* Upper Box */}
        <div className={styles.upperbox}>
          <div className={styles.upperbox1} onClick={() => openPopup('/pdf.pdf')}>
            <Image src='https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/curarrow1.png' width={100} height={100} alt='' />
            <div className={styles.textbox1}>
              <h3>BASICS OF <br /> STOCK MARKET</h3>
              <ul>
                <li>Portfolio Management</li>
                <li>Company Analysis</li>
                <li>Market Psychology</li>
              </ul>
              <p className={styles.clickText}>Click here to know more</p>
            </div>
          </div>

          <div className={styles.upperbox2} onClick={() => openPopup('/pdf.pdf')}>
            <div className={styles.textbox2}>
              <h3>FUNDAMENTAL<br /> ANALYSIS</h3>
              <ul>
                <li>Financial Statements</li>
                <li>Company Reports</li>
                <li>Market Research</li>
              </ul>
              <p className={styles.clickText}>Click here to know more</p>
            </div>
            <Image src='https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/curarrow2.png' width={100} height={100} alt='' />
          </div>
        </div>

        {/* Curriculum Heading */}
        <div className={styles.head}>
          <h1 className={styles.heading}>CURRICULUM</h1>
        </div>

        {/* Lower Box */}
        <div className={styles.lowerbox}>
          <div className={styles.lowerbox1} onClick={() => openPopup('/pdf.pdf')}>
            <Image src='https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/curarrow3.png' width={100} height={100} alt='' />
            <div className={styles.textbox3}>
              <h3>TECHNICAL <br /> ANALYSIS</h3>
              <ul>
                <li>Chart Patterns</li>
                <li>Trading Strategies</li>
                <li>Backtesting</li>
              </ul>
              <p className={styles.clickText}>Click here to know more</p>
            </div>
          </div>

          <div className={styles.lowerbox2} onClick={() => openPopup('/pdf.pdf')}>
            <div className={styles.textbox4}>
              <h3>DERIVATIVES AND STRATEGIES</h3>
              <ul>
                <li>Live Trading</li>
                <li>Options Strategies</li>
                <li>Hedging Strategies</li>
              </ul>
              <p className={styles.clickText}>Click here to know more</p>
            </div>
            <Image src='https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/curarrow4.png' width={100} height={100} alt='' />
          </div>
        </div>
      </div>

      {/* Popup/Modal */}
      {isPopupOpen && (
        <div className={styles.popupOverlay}>
          <div className={styles.popupContent}>
            <button className={styles.closeButton} onClick={closePopup}></button>
            <iframe 
              src={pdfUrl} 
              width="100%" 
              height="600px" 
              style={{ border: 'none' }} 
              title="PDF Viewer"
              
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MasterclassCurriculum;
