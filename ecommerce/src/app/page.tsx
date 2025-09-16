import Link from "next/link";
import ProductGrid from "./(components)/ProductGrid";
import { products } from "./(data)/products";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black p-8 sm:p-12">
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold sm:text-5xl">Look good. Feel better.</h1>
          <p className="mt-3 text-zinc-400">Discover quality essentials for men and women.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/men" className="rounded-md bg-foreground px-4 py-2 text-background">Shop Men</Link>
            <Link href="/women" className="rounded-md border border-zinc-700 px-4 py-2">Shop Women</Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold">Featured</h2>
          <div className="text-sm text-zinc-400">Hand-picked bestsellers</div>
        </div>
        <ProductGrid products={featured} />
      </section>
    </div>
  );
}
