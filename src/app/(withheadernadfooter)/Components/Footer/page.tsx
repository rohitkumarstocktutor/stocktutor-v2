"use client";
import React, { useState } from "react";
import Swal from "sweetalert2";
import styles from "./page.module.css";
import "@fontsource/poppins";
import Link from "next/link";
import Image from "next/image";
import { subscribe } from "@/app/services/subscribe.service";


const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    const result = await subscribe(email);

    if (result.success) {
      // Show success alert
      Swal.fire({
        title: "Subscribed!",
        text: result.message,
        icon: "success",
        confirmButtonText: "Okay",
      });
      setEmail(""); // Reset the input field after success
    } else {
      // Show error alert
      Swal.fire({
        title: "Error",
        text: result.message,
        icon: "error",
        confirmButtonText: "Retry",
      });
    }
    
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.subscription}>
          <p className={styles.subscriptionText}>
            Share your mail if you want to be a part of our exclusive community
          </p>
          <div className={styles.subscriptionForm}>
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className={styles.subscribeButton} onClick={handleSubscribe}>
              Subscribe
            </button>
          </div>
        </div>
        
        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <Link href="/master-class" className={styles.link}>
              Masterclass
            </Link>
            <Link href="/all-courses" className={styles.link}>
              Courses
            </Link>
            <Link href="virtual-trading" className={styles.link}>
              Virtual Trading
            </Link>
          </div>
          <div className={styles.linkGroup}>
          
            <Link href="/blogs" className={styles.link}>
              Blogs
            </Link>
            <Link href="/contact-us" className={styles.link}>
              Contact us
            </Link>
            <Link href="/privacy-policy#privacy" className={styles.link}>
              Privacy Policy
            </Link>
           
          </div>
          <div className={styles.linkGroup}>
            
            <Link href="/refund-policy" className={styles.link}>
              Refund Policy
            </Link>
            <Link href="/terms-and-conditions" className={styles.link}>
              Terms & Conditions
            </Link>
            {/* <Link href="/shipping-policy" className={styles.link}>
              Shipping Policy
            </Link> */}
            <Link href="/disclaimer" className={styles.link}>
            Disclaimer
            </Link>
          </div>
          <div>
            <div className={styles.appButtons}>
              <Link href="https://apps.apple.com/in/app/stock-tutor/id6476399649" className={styles.appButton}>
                <Image height={100} width={100} priority src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png" alt="App Store" />
              </Link>
              <Link href="https://play.google.com/store/apps/details?id=com.stocktutor_app&pcampaignid=web_share" className={styles.appButton}>
                <Image height={100} width={100} src="https://freelogopng.com/images/all_img/1664287128google-play-store-logo-png.png" alt="Google Play" />
              </Link>
            </div>
            <div className={styles.appButtons}>
              <Link href="https://www.tradingview.com/" className={styles.appButton}>
                <Image height={100} width={100} priority src="/tradingview.png" alt="App Store" />
              </Link>
              <Link href="https://razorpay.com/" className={styles.appButton}>
                <Image height={100} width={100} priority src="/razorpay.svg" alt="Google Play" />
              </Link>
            </div>
          </div>
        </div>

        <p className={styles.developedBy}>
          Developed by Varah Educom Pvt. Ltd. | Charts provided by{" "}
          <Link href="https://in.tradingview.com/" className="font-bold text-blue-600 text-md">
            Tradingview
          </Link>{" "}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
