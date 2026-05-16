import React from "react";
import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

export const ProductList: React.FC<{ products: Product[] }> = ({
  products,
}) => (
  <div className="product-list">
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
);
