export type BrandId =
  | "apple"
  | "samsung"
  | "pixel"
  | "tecno"
  | "infinix"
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
  /** Visual style of the placeholder render. */
  art: "iphone" | "galaxy" | "pixel" | "round" | "accessory";
  accessoryIcon?: "charger" | "earbuds" | "cable" | "powerbank";
  description: string;
  specs: { label: string; value: string }[];
}

export interface Category {
  id: BrandId;
  label: string;
  tagline: string;
}
