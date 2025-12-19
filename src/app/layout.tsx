
import { Inter } from "next/font/google";
import "./globals.css";
import "./globalsresponsive.css";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import { messaging } from "../firebase";
import { getToken, onMessage } from "firebase/messaging";
import NextTopLoader from 'nextjs-toploader';
import Provider from "./Provider";

const inter = Inter({ subsets: ["latin"] });

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Stock Market Trading Courses Online for Beginners | StockTutor",
  description: "StockTutor: Best stock market trading courses online for beginners. Learn trading strategies and techniques from experts. Start your journey to financial success today!",
  verification: {
    "google": "MJGbb7yfIZsk_iltV70JASQ7A4shfpzD8P13NtaclQg",
    other: {
      "google-site-verificatio": "MJGbb7yfIZsk_iltV70JASQ7A4shfpzD8P13NtaclQg"
    }
  },
};


export default function RootLayout({ children }: RootLayoutProps) {
  // async function requestPermission(): Promise<void> {
  //   try {
  //     const permission = await Notification.requestPermission();

  //     if (permission === "granted") {
  //       const token = await getToken(messaging, {
  //         vapidKey: 'BEurNc5xLqsK7JXdxEw0L_IHLpW1lc1tFEo7qQnOxh5MgwJHTw4BwmT8u1i8ybBs3ZjhtEFU64PTwmADWK0fgps'
  //       });
  //       if (token) {
  //       } else {
  //         console.log("No registration token available. Request permission to generate one.");
  //       }
  //     } else {
  //       console.warn("Notification permission denied.");
  //     }
  //   } catch (error) {
  //     console.error("Error requesting notification permission:", error);
  //   }
  // }

  // useEffect(() => {
  //   if (typeof window !== "undefined") {
  //     requestPermission();

  //     onMessage(messaging, (payload) => {
  //       console.log("Foreground message received:", payload);
  //     });
  //   }
  // }, []);
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: "#01233C" }}>
        <title>Stock Market Trading Courses Online for Beginners | StockTutor</title>
        <link rel="canonical" href="https://stocktutor.com" key="canonical" />
        <meta
          name="description"
          content="StockTutor: Best stock market trading courses online for beginners. Learn trading strategies and techniques from experts. Start your journey to financial success today!"
        />
        <meta name="google-site-verification" content="MJGbb7yfIZsk_iltV70JASQ7A4shfpzD8P13NtaclQg" />
        <div className="min-h-screen">
          <Toaster />
          {/* <AdPopup /> */}
          <NextTopLoader color="yellow" height={5} />
          <Provider>
            {children}
          </Provider>
        </div>
      </body>
    </html>
  );
}
