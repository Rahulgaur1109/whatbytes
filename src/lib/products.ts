export type Product = {
  id: string;
  title: string;
  price: number;
  category: "Electronics" | "Clothing" | "Home";
  brand: "Caryroy" | "ZenPlus" | "Aether" | "Nexa";
  rating: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Nexa",
    rating: 4.4,
    image: "/assets/products/running-shoes.jpg",
    description:
      "Lightweight running shoes with breathable mesh and cushioned support for daily runs.",
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 199,
    category: "Electronics",
    brand: "ZenPlus",
    rating: 4.6,
    image: "/assets/products/wireless-headphones.jpg",
    description:
      "Over-ear wireless headphones with noise isolation and deep bass response.",
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    category: "Home",
    brand: "Aether",
    rating: 4.2,
    image: "/assets/products/backpack.jpg",
    description:
      "Everyday backpack with padded laptop sleeve and water-resistant exterior.",
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Caryroy",
    rating: 4.5,
    image: "/assets/products/smartwatch.jpg",
    description:
      "Fitness-focused smartwatch with heart rate tracking and notifications.",
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Aether",
    rating: 4.1,
    image: "/assets/products/sunglasses.jpg",
    description:
      "Polarized sunglasses with UV protection and lightweight frame.",
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "ZenPlus",
    rating: 4.7,
    image: "/assets/products/digital-camera.jpg",
    description:
      "High-resolution camera with fast autofocus and optical zoom.",
  },
  {
    id: "tshirt",
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Nexa",
    rating: 4.0,
    image: "/assets/products/tshirt.jpg",
    description:
      "Soft cotton t-shirt with relaxed fit and durable stitching.",
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Caryroy",
    rating: 4.8,
    image: "/assets/products/smartphone.jpg",
    description:
      "Slim smartphone with edge-to-edge display and powerful camera system.",
  },
];

export const categories: Array<Product["category"] | "All"> = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const brands: Array<Product["brand"] | "All"> = [
  "All",
  "Caryroy",
  "ZenPlus",
  "Aether",
  "Nexa",
];
