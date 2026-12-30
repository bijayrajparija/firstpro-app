export interface Product {
  /** VARCHAR(36) Primary Key */
  product_id: string;
  /** VARCHAR(255) NOT NULL */
  title: string;
  /** VARCHAR(100) NOT NULL (e.g., Full System Exhaust, Slip-On) */
  category: string;
  /** TEXT NULLABLE - Compatible motorcycle makes and models */
  compatible_bikes: string | null;
  /** DECIMAL(10, 2) NOT NULL */
  price: number;
  /** INT DEFAULT 0 */
  stock_quantity: number;
  /** TIMESTAMP DEFAULT NOW() (ISO 8601 string for RSC serialization) */
  created_at: string;
  /** TIMESTAMP DEFAULT NOW() (ISO 8601 string for RSC serialization) */
  updated_at: string;
}

export interface CreateProductInput {
  title: string;
  category: string;
  compatible_bikes?: string | null;
  price: number;
  stock_quantity?: number;
}

export type UpdateProductInput = Partial<CreateProductInput>;
