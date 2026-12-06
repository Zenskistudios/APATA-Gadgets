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
  /** Colour used for the placeholder product render. */
  color: string;
  /**
   * Path to a real product photo in /public (e.g. "/images/products/iphone-16-pro.jpg").
   * When set, it replaces the placeholder render.
   */
  image?: string;
  /** Visual style of the placeholder render. */
  art: "iphone" | "galaxy" | "pixel" | "round" | "tablet" | "laptop" | "accessory";
  accessoryIcon?: "charger" | "earbuds" | "cable" | "powerbank";
  description: string;
  specs: { label: string; value: string }[];
}

export interface Category {
  id: BrandId;
  label: string;
  tagline: string;
}
