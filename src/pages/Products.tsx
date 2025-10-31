import { Navbar } from "@/components/Navbar";
import { Products } from "@/components/Products";
import { Footer } from "@/components/Footer";

const ProductsPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Products />
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
