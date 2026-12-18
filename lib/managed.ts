export type ManagedProduct = {
  id: string; sku: string; name: string; category: string; price: number; stock: number | null;
  status: "Draft" | "Active"; description: string; sizes: string[];
  image: string; imageAssetId: string; imagePublicId: string;
  images: { assetId: string; publicId: string; url: string; position: number; isCover: boolean }[];
};
export const managedPath = (id: string) => `/piece/?id=${encodeURIComponent(id)}`;
export async function loadManagedProducts(): Promise<ManagedProduct[]> {
  return (await loadManagedCatalogue()).products;
}
export async function loadManagedCatalogue(): Promise<{ products: ManagedProduct[]; suppressedIds: string[] }> {
  const response = await fetch("/api/products", { cache: "no-store" });
  if (!response.ok) throw new Error("Managed products could not be loaded.");
  const data = await response.json();
  return { products: data.products || [], suppressedIds: data.suppressedIds || [] };
}

import { useEffect, useState } from "react";
import { products, type Product } from "./catalog";

export function useLiveCatalogue() {
  const [catalogue, setCatalogue] = useState<{ products: ManagedProduct[]; suppressedIds: string[] } | null>(null);
  useEffect(() => {
    let active = true;
    void loadManagedCatalogue().then(data => { if (active) setCatalogue(data); }).catch(() => {});
    return () => { active = false; };
  }, []);
  const live = catalogue?.products || [];
  const suppressed = new Set(catalogue?.suppressedIds || []);
  const merged: Product[] = products.filter(product => !suppressed.has(product.id)).map(product => {
    const saved = live.find(item => item.id === product.id);
    return saved ? { ...product, name: saved.name, category: saved.category, price: saved.price, sizes: saved.sizes, image: saved.image, backImage: saved.images[1]?.url || saved.image, sideImage: saved.images[2]?.url || saved.image } : product;
  });
  return { products: merged, newProducts: live.filter(item => !products.some(original => original.id === item.id)), ready: catalogue !== null };
}
