import { Hero } from '../../features/home/components/Hero';
import { DoctorSearch } from '../../features/home/components/DoctorSearch';
import { TopServices } from '../../features/home/components/TopServices';
import { WhyChooseUs } from '../../features/home/components/WhyChooseUs';
import { PopularDoctors } from '../../features/home/components/PopularDoctors';
import { HealthContent } from '../../features/home/components/HealthContent';
import doctorImage from '../../assets/images/doctor.webp';

const Home = () => {
  return (
    <main className="overflow-x-hidden bg-white">
      <section className="relative">
        <Hero />
        <DoctorSearch />
      </section>
      <TopServices />
      <WhyChooseUs imageSrc={doctorImage} />
      <PopularDoctors />
      <HealthContent />
    </main>
  );
};

export default Home;