export type BrandId =
  | "apple"
  | "samsung"
  | "pixel"
  | "tecno"
  | "infinix"
  | "ipad"
  | "laptops"
  | "accessories";

export type Availability = "available" | "unconfirmed" | "out-of-stock";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: BrandId;
  price: number;
  previousPrice?: number;
  availability: Availability;
  /**
   * Path to a real product photo in /public (e.g. "/images/products/iphone-16-pro.jpg").
   * Products without one show a neutral "photo coming soon" tile.
   */
  image?: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface Category {
  id: BrandId;
  label: string;
  tagline: string;
}
