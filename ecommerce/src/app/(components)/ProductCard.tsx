"use client";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../(data)/products";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/${product.category}/${product.id}`}
      className="group block overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 hover:border-zinc-700"
    >
      <div className="relative aspect-[4/5] w-full bg-zinc-900">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-between p-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium">{product.title}</h3>
          <p className="mt-1 text-xs text-zinc-400">{product.category === "men" ? "Men" : "Women"}</p>
        </div>
        <span className="shrink-0 rounded-md bg-zinc-800 px-2 py-1 text-xs font-semibold">${product.price.toFixed(2)}</span>
      </div>
    </Link>
  );
}



