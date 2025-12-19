import TickerTape from "./Components/Ticker";
import Carousel from "./Components/Featuredcourseshome/page";
import Hero from "./Components/Hero/page";
import OfferingSection from "./Components/OfferingSection/OfferingSection";
import Blogs from "./Components/Blogs/Blogs";
import News from "./Components/News/News";
import Testimonials from "./Components/Testimonials/Testimonials";
import FaqSection from "./Components/Faq/page";
import Tornpaper from "./Components/Tornpaper/TornTestimonial";
import ImageGridBox from "./Components/Flipgrid/ImageGrid";
import StatsSection from "./Components/StatsSection";

export default function page() {
  return (
    <>
      <title>Stock Market Trading Courses Online for Beginners | StockTutor</title>
      <link
        rel="canonical"
        href="https://stocktutor.com/"
        key="canonical"
      />
      <meta name="description" content="StockTutor: Best stock market trading courses online for beginners. Learn trading strategies and techniques from experts. Start your journey to financial success today!"></meta>
      <div className="bg-[#01233C]">
        <Hero />
        {/* <Carousel /> */}
        <StatsSection/>
        <div className="hidden lg:block">
          <ImageGridBox />
        </div>
        <OfferingSection />
        <Tornpaper />
        <TickerTape />
        <News />
        <Blogs />
        <Testimonials />
        <FaqSection />
      </div>
    </>
  );
}
