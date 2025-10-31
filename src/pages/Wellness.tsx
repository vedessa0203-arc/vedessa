import { Navbar } from "@/components/Navbar";
import { Categories } from "@/components/Categories";
import { Footer } from "@/components/Footer";

const WellnessPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Categories />
      </main>
      <Footer />
    </div>
  );
};

export default WellnessPage;
