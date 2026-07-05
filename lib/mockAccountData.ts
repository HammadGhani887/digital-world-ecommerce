export interface MockUser {
  name: string;
  email: string;
  company: string;
  role: string;
  joinedDate: string;
}

export interface MockOrder {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled';
  total: number;
  items: { name: string; qty: number; price: number }[];
}

export interface MockHardware {
  serialNumber: string;
  model: string;
  brand: string;
  purchaseDate: string;
  warrantyStatus: 'Active' | 'Expired' | 'Pending Registration';
  warrantyExpires: string;
}

export interface MockWarranty {
  id: string;
  invoiceNumber: string;
  productName: string;
  serialNumber: string;
  registeredDate: string;
  expiryDate: string;
  status: 'Active' | 'Pending Approval' | 'Expired';
}

export interface MockLicense {
  id: string;
  softwareName: string;
  licenseKey: string;
  status: 'Active' | 'Expired' | 'Pending Renewal';
  expiryDate: string;
  price: number;
  autoRenew: boolean;
}

export interface MockVideo {
  id: string;
  title: string;
  description: string;
  category: 'POS Setup' | 'Printers' | 'Software Training' | 'Troubleshooting';
  duration: string;
  thumbnail: string;
  videoUrl: string;
}

export interface MockMaintenanceLog {
  id: string;
  date: string;
  device: string;
  serviceType: 'Routine' | 'Repair' | 'Software Update' | 'Emergency';
  technician: string;
  notes: string;
  status: 'Completed' | 'In Progress' | 'Scheduled';
}

export interface MockSubscription {
  planName: string;
  price: number;
  billingCycle: 'Monthly' | 'Annual';
  nextBillingDate: string;
  status: 'Active' | 'Past Due' | 'Cancelled';
  paymentMethod: string;
  features: string[];
}

export const mockUser: MockUser = {
  name: "Admin Usuario",
  email: "admin@empresa.es",
  company: "Restauración Central S.L.",
  role: "IT Administrator",
  joinedDate: "January 15, 2024"
};

export const mockOrders: MockOrder[] = [
  {
    id: "ORD-982103",
    date: "2026-05-12",
    status: "Delivered",
    total: 1248.50,
    items: [
      { name: "Seypos 500W IP65 Terminal TPV Capacitivo 15\"", qty: 2, price: 549.00 },
      { name: "Epson TM-T88VI Thermal Receipt Printer", qty: 1, price: 150.50 }
    ]
  },
  {
    id: "ORD-871204",
    date: "2026-02-18",
    status: "Delivered",
    total: 295.00,
    items: [
      { name: "Honeywell Orbit 7120 Barcode Scanner", qty: 1, price: 195.00 },
      { name: "Heavy Duty Cash Drawer", qty: 1, price: 100.00 }
    ]
  },
  {
    id: "ORD-109283",
    date: "2026-06-30",
    status: "Processing",
    total: 399.00,
    items: [
      { name: "TPV Soluciones Premium Cloud POS (1 Year License)", qty: 1, price: 399.00 }
    ]
  }
];

export const mockHardware: MockHardware[] = [
  {
    serialNumber: "SEY-500W-77810A",
    model: "Seypos 500W IP65 Terminal",
    brand: "Seypos",
    purchaseDate: "2026-05-12",
    warrantyStatus: "Active",
    warrantyExpires: "2029-05-12"
  },
  {
    serialNumber: "SEY-500W-77810B",
    model: "Seypos 500W IP65 Terminal",
    brand: "Seypos",
    purchaseDate: "2026-05-12",
    warrantyStatus: "Active",
    warrantyExpires: "2029-05-12"
  },
  {
    serialNumber: "EPS-TM88VI-992182",
    model: "TM-T88VI Thermal Receipt Printer",
    brand: "Epson",
    purchaseDate: "2026-05-12",
    warrantyStatus: "Active",
    warrantyExpires: "2029-05-12"
  },
  {
    serialNumber: "HON-ORB-7120-2219",
    model: "Orbit 7120 Barcode Scanner",
    brand: "Honeywell",
    purchaseDate: "2026-02-18",
    warrantyStatus: "Active",
    warrantyExpires: "2029-02-18"
  }
];

export const mockWarranties: MockWarranty[] = [
  {
    id: "WRN-1029",
    invoiceNumber: "INV-2026-982103",
    productName: "Seypos 500W IP65 Terminal TPV Capacitivo 15\"",
    serialNumber: "SEY-500W-77810A",
    registeredDate: "2026-05-14",
    expiryDate: "2029-05-12",
    status: "Active"
  },
  {
    id: "WRN-1030",
    invoiceNumber: "INV-2026-982103",
    productName: "Seypos 500W IP65 Terminal TPV Capacitivo 15\"",
    serialNumber: "SEY-500W-77810B",
    registeredDate: "2026-05-14",
    expiryDate: "2029-05-12",
    status: "Active"
  },
  {
    id: "WRN-0994",
    invoiceNumber: "INV-2026-871204",
    productName: "Honeywell Orbit 7120 Barcode Scanner",
    serialNumber: "HON-ORB-7120-2219",
    registeredDate: "2026-02-20",
    expiryDate: "2029-02-18",
    status: "Active"
  }
];

export const mockLicenses: MockLicense[] = [
  {
    id: "LIC-TPV-PREM",
    softwareName: "TPV Soluciones Premium Cloud POS",
    licenseKey: "TPS-PREM-XXXX-XXXX-XXXX-9901",
    status: "Active",
    expiryDate: "2027-06-30",
    price: 399.00,
    autoRenew: true
  },
  {
    id: "LIC-TPV-INVT",
    softwareName: "Advanced Inventory & Warehouse Module",
    licenseKey: "TPS-INVT-XXXX-XXXX-XXXX-1120",
    status: "Expired",
    expiryDate: "2026-06-15",
    price: 149.00,
    autoRenew: false
  }
];

export const mockVideos: MockVideo[] = [
  {
    id: "VID-1",
    title: "Setting up your Seypos POS Terminal",
    description: "Learn how to assemble, connect peripherals, and boot up your Seypos 500W terminal for the first time.",
    category: "POS Setup",
    duration: "12:45",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=350",
    videoUrl: "#"
  },
  {
    id: "VID-2",
    title: "Epson Thermal Printer Driver Installation & Troubleshooting",
    description: "Step-by-step driver installation walkthrough and how to configure automatic cash drawer triggers.",
    category: "Printers",
    duration: "08:20",
    thumbnail: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=350",
    videoUrl: "#"
  },
  {
    id: "VID-3",
    title: "Closing Sales & Generating Reports in TPV Cloud",
    description: "Detailed walkthrough of the daily cash-out process, inventory audits, and exportable CSV reports.",
    category: "Software Training",
    duration: "15:30",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=350",
    videoUrl: "#"
  }
];

export const mockMaintenanceLogs: MockMaintenanceLog[] = [
  {
    id: "MNT-8812",
    date: "2026-06-10",
    device: "Seypos 500W IP65 Terminal (SEY-500W-77810A)",
    serviceType: "Routine",
    technician: "Carlos Gómez",
    notes: "General diagnostic scan completed. Fan cleaned of dust build-up. System cache cleared. Thermal paste checked and reported OK.",
    status: "Completed"
  },
  {
    id: "MNT-8411",
    date: "2026-04-05",
    device: "Epson TM-T88VI Printer (EPS-TM88VI-992182)",
    serviceType: "Repair",
    technician: "Marta Ruiz",
    notes: "Paper cutter mechanism jammed due to external debris. Mechanism disassembled, cleaned, and lubricated. Test print run of 50 receipts successful.",
    status: "Completed"
  },
  {
    id: "MNT-9012",
    date: "2026-07-15",
    device: "Whole System Software Integration",
    serviceType: "Software Update",
    technician: "Carlos Gómez",
    notes: "Scheduled update to V4.2.1 Cloud API to comply with new Spanish TicketBAI protocols. Integration mapping scheduled for morning.",
    status: "Scheduled"
  }
];

export const mockSubscription: MockSubscription = {
  planName: "B2B Premium Enterprise Support",
  price: 89.00,
  billingCycle: "Monthly",
  nextBillingDate: "2026-08-01",
  status: "Active",
  paymentMethod: "Visa ending in 4421",
  features: [
    "24/7 Telephone & Email support",
    "Guaranteed 4-hour on-site technician response",
    "Automatic TicketBAI & Verifactu software compliance updates",
    "Annual preventive hardware maintenance checkup",
    "15% Discount on replacement parts & accessories"
  ]
};
