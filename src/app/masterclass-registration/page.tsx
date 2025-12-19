import MasterclassCurriculum from "../(withheadernadfooter)/Components/Curriculum/page";
import FaqSection from "../(withheadernadfooter)/Components/Faq/page";
import BookingForm from "../(withheadernadfooter)/Components/Form/BookingForm";
import MeetOurTutors from "../(withheadernadfooter)/Components/MeetTutors";
import MobileCurriculum from "../(withheadernadfooter)/Components/MobileCurriculum/MobileCurriculum";
import News from "../(withheadernadfooter)/Components/News/News";
import OfferingSection from "../(withheadernadfooter)/Components/OfferingSection/OfferingSection";
import Testimonials from "../(withheadernadfooter)/Components/Testimonials/Testimonials";
import Tickertape from "../(withheadernadfooter)/Components/Ticker";
import Tornpaper from "../(withheadernadfooter)/Components/Tornpaper/TornTestimonial";


export default function Home() {
  return (
    <>
    <BookingForm/>
    <MasterclassCurriculum/>
    <MobileCurriculum/>
    <MeetOurTutors/>
    <div style={{backgroundColor:'#01233C'}}>
    <Tornpaper/>
    </div>
    <Tickertape/>
    <OfferingSection/>
    <News/>
    <Testimonials/>
    <FaqSection/>
    </>
  );
}
