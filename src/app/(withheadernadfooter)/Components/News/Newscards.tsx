// pages/index.tsx
import React from "react";
import Image from "next/image";
import "tailwindcss/tailwind.css";
import Link from "next/link";

interface CardProps {
  id: number;
  image: string;
  imglink: string;
}


const cards = [
  {
    id: 1,
    image: "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278175/news-paper_eo8fln.png",
    imglink: 'https://skilloutlook.com/education/stock-tutor-partners-with-bombay-stock-exchange-to-offer-exclusive-bse-certified-credential#:~:text=Corner%20%3E%20Current%20Article-,Stock%20Tutor%20Partners%20with%20Bombay%20Stock,Offer%20Exclusive%20BSE%2DCertified%20Credential&text=Gurugram%20%3A%20Stock%20Tutor%2C%20a%20leading,(BSE)%20on%20July%208'
  },
  {
    id: 2,
    image: "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278343/news-paper2_npvo0s.png",
    imglink: 'https://newspatrolling.com/stock-tutor-partners-with-bombay-stock-exchange-to-offer-exclusive-bse-certified-credential/'
  },
  {
    id: 3,
    image: "https://res.cloudinary.com/dtjsipwvp/image/upload/v1725278389/CD611350-844C-4390-B23B-C9870DC5B67F_1_olygjo.png",
    imglink: 'https://onlinemediacafe.com/business/stock-tutor-partners-with-bombay-stock-exchange-to-offer-exclusive-bse-certified-credential/'
  }





];


const Newscards: React.FC = () => {
  return (
    <div className="max-w-[100%] m-auto px-6 sm:px-6 md:px-10 lg:px-16 py-8">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-20">
        {cards.map((cards) => (
          <div key={cards.id}>
            <div className="relative w-full m-auto" style={{ height: '75vh' }}>
              <Link href={cards.imglink}>
                <Image
                  src={cards.image}
                  alt="image"
                  layout="fill"
                  objectFit="fill"
                  className="rounded-2xl"
                  style={{
                    boxShadow: '#F4C113 8.4px 8.4px 1.2px'

                  }}

                />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Newscards;
