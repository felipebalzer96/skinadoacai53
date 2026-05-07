import {products} from "../data/Cards";
import { ProductCard } from "../types/ProductCard";

export default function HeroCards() {
  return (
     <section className="mt-10 flex-center justify-center md:justify-between  py-10 w-auto px-4">
      
      <div className=" h-40  md:max-w-7xl mx-auto grid 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4   
  gap-6 
  justify-items-center">

        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </section>
  );
}