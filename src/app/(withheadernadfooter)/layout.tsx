import Analytics from "../Components/gtmComponent";
import Footer from "./Components/Footer/page";
import Navbar from "./Components/Navbar";

export const metadata = {
  title: "Stock Market Trading Courses Online for Beginners | StockTutor",
  description:
    "StockTutor: Best stock market trading courses online for beginners. Learn trading strategies and techniques from experts. Start your journey to financial success today!",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen ">
      <Navbar />
      <Analytics />
      {children}
      <Footer />
    </div>
  );
}
