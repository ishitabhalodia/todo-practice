import Image from "next/image";
import { getProductById, products } from "../../(data)/products";

type Params = {
  params: Promise<{ category: "men" | "women"; id: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ category: p.category, id: p.id }));
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <div className="text-xl font-semibold">${product.price.toFixed(2)}</div>
        <p className="text-zinc-400">{product.description}</p>
        <button className="mt-4 w-full rounded-md bg-foreground px-4 py-2 text-background md:w-auto">Add to Cart</button>
      </div>
    </div>
  );
}



