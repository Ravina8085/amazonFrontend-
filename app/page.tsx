import  ProductCarousel from "../app/components/product/ProductCarousel";
import  ProductGrid  from "../app/components/product/ProductGrid";


export default function HomePage() {
  return (
   <div
      className="space-y-10 p-6"
      style={{ backgroundColor: "#d1d5de" }}
    >
      <ProductCarousel />
      <ProductGrid  />
    </div>
  );
}
