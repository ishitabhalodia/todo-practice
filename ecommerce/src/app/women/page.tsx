import ProductGrid from "../(components)/ProductGrid";
import { getProductsByCategory } from "../(data)/products";

export const metadata = {
  title: "Women's Clothing | Wearly",
};

export default function WomenPage() {
  const items = getProductsByCategory("women");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Women</h1>
        <p className="text-zinc-400">Versatile pieces for everyday comfort.</p>
      </div>
      <ProductGrid products={items} />
    </div>
  );
}



