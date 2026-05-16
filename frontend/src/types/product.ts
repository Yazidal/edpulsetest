export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock_status: "in_stock" | "low_stock" | "out_of_stock";
}

export interface ProductsResponse {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
