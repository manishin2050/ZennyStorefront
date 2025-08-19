import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import BrandLogos from "@/components/sections/brand-logos";
import Categories from "@/components/sections/categories";
import NewArrivals from "@/components/sections/new-arrivals";
import Statistics from "@/components/sections/statistics";
import PopularModels from "@/components/sections/popular-models";
import CustomerReviews from "@/components/sections/customer-reviews";
import News from "@/components/sections/news";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <title>ZENNY - Luxury Watch Collection</title>
      <meta name="description" content="Discover premium luxury watches and timepieces. Experience the finest craftsmanship and elegant designs from ZENNY's exclusive collection." />
      
      <Header />
      <main>
        <Hero />
        <BrandLogos />
        <Categories />
        <NewArrivals />
        <Statistics />
        <PopularModels />
        <CustomerReviews />
        <News />
      </main>
      <Footer />
    </div>
  );
}
