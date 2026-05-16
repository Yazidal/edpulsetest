import { Injectable } from '@nestjs/common';
import { QueryProductsDto } from './dto/query-products.dto';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock_status: StockStatus;
}

export interface ProductsListResult {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Food',
  'Books',
  'Sports',
] as const;

const STOCK_STATUSES: StockStatus[] = ['in_stock', 'low_stock', 'out_of_stock'];

@Injectable()
export class ProductsService {
  private products: Product[] = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    category: CATEGORIES[i % CATEGORIES.length],
    price: parseFloat((Math.random() * 100 + 10).toFixed(2)),
    stock_status: STOCK_STATUSES[i % STOCK_STATUSES.length],
  }));

  findAll(query: QueryProductsDto): ProductsListResult {
    let filtered = [...this.products];

    if (query.category) {
      filtered = filtered.filter((p) => p.category === query.category);
    }
    if (query.stock_status) {
      filtered = filtered.filter((p) => p.stock_status === query.stock_status);
    }

    const total = filtered.length;
    const page = query.page || 1;
    const limit = query.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
