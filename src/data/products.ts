import type { Product } from "./types";

/**
 * DEMONSTRATION DATA ONLY.
 * Names, prices, specifications and availability below are placeholders so the
 * storefront can be previewed. Replace with real catalogue data before launch.
 */
export const products: Product[] = [
  {
    id: "p1",
    slug: "iphone-16-pro",
    name: "iPhone 16 Pro",
    brand: "Apple",
    category: "apple",
    price: 1850000,
    previousPrice: 1950000,
    availability: "unconfirmed",
    description:
      "Sample listing for a flagship iPhone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.3"' },
      { label: "Storage", value: "256GB" },
      { label: "Main camera", value: "48MP" },
    ],
  },
  {
    id: "p2",
    slug: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    category: "apple",
    price: 1150000,
    availability: "unconfirmed",
    description:
      "Sample listing for a mainstream iPhone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.1"' },
      { label: "Storage", value: "128GB" },
      { label: "Main camera", value: "48MP" },
    ],
  },
  {
    id: "p3",
    slug: "galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "samsung",
    price: 1750000,
    previousPrice: 1850000,
    availability: "unconfirmed",
    description:
      "Sample listing for a flagship Galaxy phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.9"' },
      { label: "Storage", value: "256GB" },
      { label: "Main camera", value: "200MP" },
    ],
  },
  {
    id: "p4",
    slug: "galaxy-a56",
    name: "Samsung Galaxy A56",
    brand: "Samsung",
    category: "samsung",
    price: 520000,
    availability: "unconfirmed",
    description:
      "Sample listing for a mid-range Galaxy phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.7"' },
      { label: "Storage", value: "128GB" },
      { label: "Main camera", value: "50MP" },
    ],
  },
  {
    id: "p5",
    slug: "pixel-9-pro",
    name: "Google Pixel 9 Pro",
    brand: "Google",
    category: "pixel",
    price: 1300000,
    availability: "unconfirmed",
    description:
      "Sample listing for a Pixel phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.3"' },
      { label: "Storage", value: "128GB" },
      { label: "Main camera", value: "50MP" },
    ],
  },
  {
    id: "p6",
    slug: "tecno-camon-30-pro",
    name: "Tecno Camon 30 Pro",
    brand: "Tecno",
    category: "tecno",
    price: 365000,
    previousPrice: 395000,
    availability: "unconfirmed",
    description:
      "Sample listing for a Tecno phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.78"' },
      { label: "Storage", value: "256GB" },
      { label: "Main camera", value: "50MP" },
    ],
  },
  {
    id: "p7",
    slug: "infinix-note-40-pro",
    name: "Infinix Note 40 Pro",
    brand: "Infinix",
    category: "infinix",
    price: 290000,
    availability: "unconfirmed",
    description:
      "Sample listing for an Infinix phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.78"' },
      { label: "Storage", value: "256GB" },
      { label: "Main camera", value: "108MP" },
    ],
  },
  {
    id: "p8",
    slug: "fast-charger-20w",
    name: "20W USB-C Fast Charger",
    brand: "Accessory",
    category: "accessories",
    price: 18000,
    availability: "unconfirmed",
    description:
      "Sample accessory listing. Replace this text with the real product description.",
    specs: [
      { label: "Output", value: "20W" },
      { label: "Port", value: "USB-C" },
    ],
  },
  {
    id: "p9",
    slug: "wireless-earbuds",
    name: "Wireless Earbuds",
    brand: "Accessory",
    category: "accessories",
    price: 35000,
    previousPrice: 42000,
    availability: "unconfirmed",
    description:
      "Sample accessory listing. Replace this text with the real product description.",
    specs: [
      { label: "Connection", value: "Bluetooth" },
      { label: "Case", value: "Charging case" },
    ],
  },
  {
    id: "p10",
    slug: "power-bank-20000",
    name: "20,000mAh Power Bank",
    brand: "Accessory",
    category: "accessories",
    price: 32000,
    availability: "unconfirmed",
    description:
      "Sample accessory listing. Replace this text with the real product description.",
    specs: [
      { label: "Capacity", value: "20,000mAh" },
      { label: "Ports", value: "USB-A + USB-C" },
    ],
  },
  {
    id: "p11",
    slug: "braided-usb-c-cable",
    name: "Braided USB-C Cable",
    brand: "Accessory",
    category: "accessories",
    price: 6500,
    availability: "unconfirmed",
    description:
      "Sample accessory listing. Replace this text with the real product description.",
    specs: [
      { label: "Length", value: "1.5m" },
      { label: "Connector", value: "USB-C" },
    ],
  },
  {
    id: "p12",
    slug: "infinix-zero-40",
    name: "Infinix Zero 40",
    brand: "Infinix",
    category: "infinix",
    price: 420000,
    availability: "unconfirmed",
    description:
      "Sample listing for an Infinix phone. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '6.78"' },
      { label: "Storage", value: "256GB" },
      { label: "Main camera", value: "50MP" },
    ],
  },
  {
    id: "p13",
    slug: "ipad-air-11",
    name: 'iPad Air 11"',
    brand: "Apple",
    category: "ipad",
    price: 780000,
    previousPrice: 820000,
    availability: "unconfirmed",
    description:
      "Sample listing for an iPad. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '11"' },
      { label: "Storage", value: "128GB" },
      { label: "Connectivity", value: "Wi-Fi" },
    ],
  },
  {
    id: "p14",
    slug: "ipad-10th-gen",
    name: "iPad 10th Generation",
    brand: "Apple",
    category: "ipad",
    price: 480000,
    availability: "unconfirmed",
    description:
      "Sample listing for an iPad. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '10.9"' },
      { label: "Storage", value: "64GB" },
      { label: "Connectivity", value: "Wi-Fi" },
    ],
  },
  {
    id: "p15",
    slug: "macbook-air-13",
    name: 'MacBook Air 13"',
    brand: "Apple",
    category: "laptops",
    price: 1450000,
    previousPrice: 1550000,
    availability: "unconfirmed",
    description:
      "Sample listing for a MacBook. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '13"' },
      { label: "Memory", value: "16GB" },
      { label: "Storage", value: "256GB SSD" },
    ],
  },
  {
    id: "p16",
    slug: "hp-pavilion-15",
    name: 'HP Pavilion 15"',
    brand: "HP",
    category: "laptops",
    price: 720000,
    availability: "unconfirmed",
    description:
      "Sample listing for a Windows laptop. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '15.6"' },
      { label: "Memory", value: "16GB" },
      { label: "Storage", value: "512GB SSD" },
    ],
  },
  {
    id: "p17",
    slug: "lenovo-ideapad-slim-3",
    name: "Lenovo IdeaPad Slim 3",
    brand: "Lenovo",
    category: "laptops",
    price: 560000,
    availability: "unconfirmed",
    description:
      "Sample listing for a Windows laptop. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '15.6"' },
      { label: "Memory", value: "8GB" },
      { label: "Storage", value: "256GB SSD" },
    ],
  },
  {
    id: "p18",
    slug: "dell-inspiron-15",
    name: 'Dell Inspiron 15"',
    brand: "Dell",
    category: "laptops",
    price: 650000,
    previousPrice: 690000,
    availability: "unconfirmed",
    description:
      "Sample listing for a Windows laptop. Replace this text with the real product description.",
    specs: [
      { label: "Display", value: '15.6"' },
      { label: "Memory", value: "16GB" },
      { label: "Storage", value: "512GB SSD" },
    ],
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);
