import React from "react";
import type { Product } from "../types/product";

const stockLabel: Record<Product["stock_status"], string> = {
  in_stock: "En stock",
  low_stock: "Stock faible",
  out_of_stock: "Rupture",
};

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="product-card">
    <h3>{product.name}</h3>
    <p>{product.category}</p>
    <p>{product.price.toFixed(2)} €</p>
    <span className={`stock ${product.stock_status}`}>
      {stockLabel[product.stock_status]}
    </span>
  </div>
);
