import ProductGrid from "../(components)/ProductGrid";
import { getProductsByCategory } from "../(data)/products";

export const metadata = {
  title: "Men's Clothing | Wearly",
};

export default function MenPage() {
  const items = getProductsByCategory("men");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Men</h1>
        <p className="text-zinc-400">Everyday essentials designed to last.</p>
      </div>
      <ProductGrid products={items} />
    </div>
  );
}



