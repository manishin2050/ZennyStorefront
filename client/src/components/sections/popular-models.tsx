import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import ProductCard from "@/components/ui/product-card";

export default function PopularModels() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/popular"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-primary mb-4">Most Popular Models</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse bg-accent rounded-lg">
                <div className="h-64 bg-secondary rounded-t-lg mb-4"></div>
                <div className="p-6 space-y-2">
                  <div className="h-4 bg-secondary rounded w-3/4"></div>
                  <div className="h-6 bg-secondary rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-primary mb-4">Most Popular Models</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} variant="accent" />
          ))}
        </div>
      </div>
    </section>
  );
}
