export type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
  category: "men" | "women";
  description: string;
};

export const products: Product[] = [
  {
    id: "m-tee-01",
    title: "Classic Men's Cotton Tee",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop",
    category: "men",
    description: "Soft cotton tee with a tailored regular fit."
  },
  {
    id: "m-hood-01",
    title: "Men's Fleece Hoodie",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    category: "men",
    description: "Cozy fleece hoodie with kangaroo pocket and ribbed cuffs."
  },
  {
    id: "m-jean-01",
    title: "Men's Slim Fit Jeans",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop",
    category: "men",
    description: "Stretch denim for comfort with a slim tapered leg."
  },
  {
    id: "w-dress-01",
    title: "Women's Summer Dress",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    category: "women",
    description: "Lightweight floral dress with a flattering A-line silhouette."
  },
  {
    id: "w-top-01",
    title: "Women's Ribbed Tank",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1544038967-f0b21884ce1d?q=80&w=1200&auto=format&fit=crop",
    category: "women",
    description: "Breathable ribbed tank made from cotton blend."
  },
  {
    id: "w-jean-01",
    title: "Women's High Rise Jeans",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1520975954732-35dd222996f2?q=80&w=1200&auto=format&fit=crop",
    category: "women",
    description: "High rise jeans with slight stretch and straight leg."
  }
];

export function getProductsByCategory(category: "men" | "women"): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}


