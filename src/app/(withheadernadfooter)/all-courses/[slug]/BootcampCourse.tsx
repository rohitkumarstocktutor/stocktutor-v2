"use client";
import React, { FormEvent, FormEventHandler, useState } from "react";
import styles from "./bootcamp.module.css";
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";
import Image from "next/image";
import styled from "styled-components";
import { useParams, useRouter } from "next/navigation";
import Masterclasstabs from "../../Components/Masterclasstabs/page";
import { toastError, toastSuccess } from "@/app/utils/utils";
import { createBootcamp } from "@/app/services/order.service";
import axiosAuth from "@/services/axios.service";
import { url } from "@/app/services/url";

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #ffd700;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  cursor: pointer;
  font-weight: bold;
  color: rgb(1, 35, 60);
  margin-top: 10px;

  @media (max-width: 768px) {
    padding: 8px;
    font-size: 0.9em;
  }
`;

interface TutorData {
  name: string;
  qualification: string;
  details: string;
  image: string;
}

function BootcampCourse({ course }: any) {
  const [name, setName] = useState<String | any>();
  const [email, setEmail] = useState<String | any>();
  const [phoneNumber, setPhoneNumber] = useState<String | any>();

  const params = useParams();
  const router = useRouter();

  function loadScript(src: any) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }


  const handlePayment = async () => {
    router.push(`/Bootcamp/${course?.slug}`);
  };

  return (
    <div>

      <div
        className={`${styles.formbox} ${styles["custom-box-1"]} block sm:block md:block lg:block`}
      >
        <div className=" flex items-center justify-center">
          {/* <iframe
            src="https://player.vimeo.com/video/906291886?h=d8ccba3001&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          ></iframe> */}
          <Image src={course.cover} width={200} height={200} className="rounded-2xl" alt={course.tutor.name} />
          
        </div>
        <div className="text-center justify-center align-center">
          <Button onClick={handlePayment} type="submit">
            Enroll Now
          </Button>
        </div>
      </div>
      <div className={styles.main}>
        <div className={styles.headbox}>
          <h3>{course?.title}</h3>
          <p className={styles.headboxpara}>{course?.description}</p>
          <p className={styles.price}>
            {course?.price}/-{" "}
            <span style={{ color: "#B2B2B2", fontSize: "16px" }}>
              {" "}
              <s>{course?.mrp}/-</s>
            </span>
          </p>
        </div>

        {/* enroll button form with sticky position for mobile screens */}
        {/* <div className={`${styles.formbox} ${styles["custom-box"]} m-auto block sm:block md:hidden lg:hidden mb-10`} style={{border:'2px solid red'}}>
          <div className={styles.myvideo} style={{border:'2px solid red'}}>
            <iframe
              src="https://player.vimeo.com/video/906291886?h=d8ccba3001&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <h3 className="ms-10">
            BSE CERTIFIED{" "}
            <span style={{ color: "white" }}>OPTIONS TRADING BOOTCAMP</span>
          </h3>
          <Button onClick={handlePayment} type="submit">
            Enroll Now
          </Button>
        </div> */}
        {/* <div className={`${styles.formbox} ${styles["custom-box"]} m-auto block sm:block md:hidden lg:hidden mb-10`} >
  <div className={styles.myvideo}>
    <iframe
      src="https://player.vimeo.com/video/906291886?h=d8ccba3001&amp;badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
  <h3 className="ms-10">
    BSE CERTIFIED{" "}
    <span style={{ color: "white" }}>OPTIONS TRADING BOOTCAMP</span>
  </h3>
  <Button onClick={handlePayment} type="submit">
    Enroll Now
  </Button>
</div> */}
      </div>

      <Masterclasstabs initialCourse={course} />
      <div className={styles.certificatebox}>
        <h3>BSE CERTIFIED CURRICULUM</h3>
        <Image
          src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/certificate.jpg"
          width={300}
          height={200}
          alt=""
          className={styles.certificateboximg}
        />
      </div>
      <div className={styles.whatget}>
        <h3>
          WHAT YOU WILL GET IN <br></br>OPTION KIT
        </h3>
        <div className={styles.mainbox}>
          <div className={styles.upperbox}>
            <p
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                backgroundColor: "#203E54",
                width: "200px",
                height: "100px",
                textAlign: "center",
                color: "#4DE3DA",
                border: "1px solid #4DE3DA",
              }}
            >
              Free access to virtual trading
            </p>
            <p
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                backgroundColor: "#203E54",
                width: "200px",
                height: "100px",
                textAlign: "center",
                color: "#34CC7A",
                border: "1px solid #34CC7A",
              }}
            >
              8 Secret Strategies{" "}
            </p>
          </div>
          <div className={styles.upperbox}>
            <p
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                backgroundColor: "#203E54",
                width: "200px",
                height: "100px",
                textAlign: "center",
                color: "#E97272",
                border: "1px solid #E97272",
              }}
            >
              Introductory Course
            </p>
            <p
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "12px",
                backgroundColor: "#203E54",
                width: "200px",
                height: "100px",
                textAlign: "center",
                color: "#FFCB42",
                border: "1px solid #FFCB42",
              }}
            >
              Sensibull Training
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BootcampCourse;
