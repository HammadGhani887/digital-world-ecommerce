export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // Base price without IVA
  iva: number; // IVA amount (e.g., 21%)
  totalPrice: number; // Base + IVA
  categorySlug: string;
  subCategorySlug?: string;
  brand: string;
  imageUrl: string;
  features: string[];
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
}

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: "prod_1",
    slug: "tpv-tactil-pro-15",
    name: "POS Touch Pro 15\"",
    description: "Point of sale terminal with a 15-inch capacitive touch screen, Intel Core i5 processor, 8GB RAM, and 256GB SSD. Ideal for hospitality and retail with heavy workloads.",
    price: 850.00,
    iva: 178.50,
    totalPrice: 1028.50,
    categorySlug: "terminales",
    subCategorySlug: "restauracion",
    brand: "IberianPOS",
    imageUrl: "/images/terminal_15.png",
    features: ["15\" Capacitive Touch Screen", "Intel Core i5", "8GB RAM / 256GB SSD", "Windows 10 IoT"]
  },
  {
    id: "prod_2",
    slug: "impresora-termica-80mm-wifi",
    name: "Thermal Printer 80mm WiFi",
    description: "High-speed thermal receipt printer (250mm/s) with WiFi, USB, and Ethernet connectivity. Automatic cutter. Ideal for kitchens and customer receipts.",
    price: 145.00,
    iva: 30.45,
    totalPrice: 175.45,
    categorySlug: "impresoras",
    subCategorySlug: "termicas",
    brand: "Epson",
    imageUrl: "/images/thermal_printer.png",
    features: ["80mm Paper", "Automatic cutter", "WiFi / USB / LAN", "250mm/s"]
  },
  {
    id: "prod_3",
    slug: "cajon-portamonedas-41x41",
    name: "Automatic Cash Drawer 41x41",
    description: "Heavy-duty steel cash drawer with automatic RJ11 opening (24V). 8 coin compartments and 4 bill compartments.",
    price: 45.00,
    iva: 9.45,
    totalPrice: 54.45,
    categorySlug: "accesorios",
    brand: "Mustek",
    imageUrl: "/images/cash_drawer.png",
    features: ["RJ11 24V Opening", "8 Coins / 4 Bills", "Stainless Steel"]
  },
  {
    id: "prod_4",
    slug: "lector-codigo-barras-2d-inalambrico",
    name: "Wireless 2D Barcode Scanner",
    description: "Omnidirectional laser scanner capable of reading 1D and 2D (QR) codes on mobile screens. Wireless via Bluetooth and radio frequency.",
    price: 95.00,
    iva: 19.95,
    totalPrice: 114.95,
    categorySlug: "lectores",
    brand: "Honeywell",
    imageUrl: "/images/barcode_scanner.png",
    features: ["Wireless", "Reads 1D / 2D (QR)", "2000mAh Battery"]
  },
  {
    id: "prod_5",
    slug: "tpv-compacto-android",
    name: "Compact Android POS 11\"",
    description: "Ultra-compact all-in-one POS system with Android 11. Integrated 58mm printer. Perfect for food trucks and small businesses.",
    price: 420.00,
    iva: 88.20,
    totalPrice: 508.20,
    categorySlug: "terminales",
    subCategorySlug: "retail",
    brand: "Sunmi",
    imageUrl: "/images/compact_pos.png",
    features: ["11\" Screen", "Android 11", "Integrated 58mm Printer"]
  },
  {
    id: "prod_6",
    slug: "kiosko-autoservicio-24",
    name: "Self-Service Kiosk 24\"",
    description: "Interactive kiosk for fast food restaurants. 24\" capacitive screen, floor stand, QR code reader, and space for a payment terminal.",
    price: 1850.00,
    iva: 388.50,
    totalPrice: 2238.50,
    categorySlug: "terminales",
    subCategorySlug: "kioskos",
    brand: "IberianPOS",
    imageUrl: "/images/kiosk_24.png",
    features: ["24\" Screen", "Self-ordering", "VESA Mount", "Integrated 80mm Printer"]
  },
  {
    id: "prod_7",
    slug: "licencia-software-hosteleria-anual",
    name: "Hospitality POS Software License (Annual)",
    description: "Annual subscription to our leading hospitality software. Includes order management, tables, delivery, stock control, and analytics. Updates and support included.",
    price: 240.00,
    iva: 50.40,
    totalPrice: 290.40,
    categorySlug: "software",
    subCategorySlug: "suscripciones",
    brand: "IberianPOS",
    imageUrl: "/images/pos_software.png",
    features: ["Table Management", "Cloud Analytics", "24/7 Tech Support"]
  },
  {
    id: "prod_8",
    slug: "pack-tpv-restaurante-completo",
    name: "Complete Restaurant POS Bundle",
    description: "The complete kit to get started: 15\" Touch POS, 80mm Receipt Printer, Cash Drawer, and 1 year of Software.",
    price: 1100.00,
    iva: 231.00,
    totalPrice: 1331.00,
    categorySlug: "terminales",
    subCategorySlug: "restauracion",
    brand: "IberianPOS",
    imageUrl: "/images/pos_bundle.png",
    features: ["All Included", "1 Year Software", "3-Year Warranty"]
  },
  {
    id: "prod_9",
    slug: "balanza-comercial-conectada",
    name: "Connected Commercial Scale",
    description: "Precision scale with direct RS232/USB connection to the POS software. Dual display for customer and vendor. Up to 15Kg.",
    price: 215.00,
    iva: 45.15,
    totalPrice: 260.15,
    categorySlug: "accesorios",
    brand: "Dibal",
    imageUrl: "/images/commercial_scale.png",
    features: ["Dual Display", "RS232 Connection", "Up to 15 Kg", "Certified"]
  }
];

export async function getProducts(limit?: number, offset?: number): Promise<PaginatedResult<Product>> {
  let data = DUMMY_PRODUCTS;
  const total = data.length;
  if (limit !== undefined && offset !== undefined) {
    data = data.slice(offset, offset + limit);
  }
  return { data, total };
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return DUMMY_PRODUCTS.find(p => p.slug === slug);
}

export async function getProductsByCategory(slug: string, limit?: number, offset?: number): Promise<PaginatedResult<Product>> {
  let data = DUMMY_PRODUCTS.filter(p => p.categorySlug === slug);
  const total = data.length;
  if (limit !== undefined && offset !== undefined) {
    data = data.slice(offset, offset + limit);
  }
  return { data, total };
}

export async function searchProducts(query: string, limit?: number, offset?: number): Promise<PaginatedResult<Product>> {
  const q = query.toLowerCase();
  let data = DUMMY_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.description.toLowerCase().includes(q)
  );
  const total = data.length;
  if (limit !== undefined && offset !== undefined) {
    data = data.slice(offset, offset + limit);
  }
  return { data, total };
}
