export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Zero-gravity foam for daily tempo miles.",
    price: 165,
    category: "Sneakers",
    emoji: "👟",
    accent: "#2563eb",
    image: "/products/wave-runner.svg",
    description:
      "Engineered with dual-density nitrogen-infused midsole foam and a breathable monofilament mesh upper, Wave Runner delivers effortless energy return from morning warmups to evening city miles.",
    specs: [
      "Weight: 224g (Men's US 9)",
      "Heel-to-Toe Drop: 8mm",
      "Upper: Recycled monofilament knit",
      "Outsole: High-abrasion wet-grip rubber",
    ],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Adaptive noise cancellation in a featherweight shell.",
    price: 149,
    category: "Audio",
    emoji: "🎧",
    accent: "#7c3aed",
    image: "/products/pulse-buds.svg",
    description:
      "Custom 11mm beryllium-coated drivers pair with real-time hybrid ANC to isolate your focus anywhere. Built for deep work sessions, flights, and rain-soaked runs.",
    specs: [
      "Battery: 9h buds + 27h USB-C case",
      "Connectivity: Bluetooth 5.4 multipoint",
      "Protection: IP55 sweat & dust resistant",
      "Audio: Lossless AAC & LDAC support",
    ],
  },
  {
    id: "stride-apex",
    name: "Stride Apex",
    tagline: "Carbon-plated trail grip built for technical terrain.",
    price: 195,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#059669",
    image: "/products/stride-apex.svg",
    description:
      "A forked carbon propulsion plate meets 4.5mm Vibram-grade lugs for confident traction on loose gravel, wet granite, and steep switchbacks.",
    specs: [
      "Weight: 268g (Men's US 9)",
      "Lug Depth: 4.5mm multi-directional",
      "Plate: Forked Pebax-carbon composite",
      "Shielding: Ballistic ripstop toe rand",
    ],
  },
  {
    id: "echo-studio",
    name: "Echo Studio",
    tagline: "Planar magnetic clarity for desk and studio.",
    price: 320,
    category: "Audio",
    emoji: "🎵",
    accent: "#db2777",
    image: "/products/echo-studio.svg",
    description:
      "Open-back planar magnetic headphones tuned for studio-accurate imaging and fatigue-free listening. Machined aluminum yokes and memory-foam lambskin pads.",
    specs: [
      "Drivers: 90mm planar magnetic",
      "Impedance: 32 Ohms (easy to drive)",
      "Cable: Detachable braided 3.5mm + 6.35mm",
      "Weight: 345g without cable",
    ],
  },
  {
    id: "chronos-ring",
    name: "Chronos Ring",
    tagline: "Discreet sleep, HRV, and recovery tracking in titanium.",
    price: 279,
    category: "Wearables",
    emoji: "💍",
    accent: "#0891b2",
    image: "/products/chronos-ring.svg",
    description:
      "Grade 5 brushed titanium houses optical heart-rate, skin temperature, and SpO2 sensors in a 2.6mm profile you forget you're wearing.",
    specs: [
      "Material: Grade 5 PVD-coated titanium",
      "Battery Life: Up to 7 days per charge",
      "Water Resistance: 100m (10 ATM)",
      "Sensors: PPG, NTC temp, 3-axis accelerometer",
    ],
  },
  {
    id: "velo-watch-s2",
    name: "Velo Watch S2",
    tagline: "Dual-band GPS and sapphire glass for endurance athletes.",
    price: 399,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ea580c",
    image: "/products/velo-watch-s2.svg",
    description:
      "Built with an always-on transflective MIP display that stays razor-sharp in direct sunlight, paired with offline topographic maps and 40-hour GPS endurance.",
    specs: [
      "Display: 1.3-inch sapphire crystal MIP",
      "GPS: Dual-frequency L1 + L5 multi-GNSS",
      "Battery: 18 days smartwatch / 40h GPS",
      "Bezel: Bead-blasted stainless steel",
    ],
  },
  {
    id: "pocket-dock-pro",
    name: "Pocket Dock Pro",
    tagline: "100W GaN power and 10Gbps USB-C hub in one block.",
    price: 89,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#d97706",
    image: "/products/pocket-dock-pro.svg",
    description:
      "Replace three chargers and a dongle with a single palm-sized GaN workstation hub. Drives a 4K60 external display while fast-charging your laptop and phone.",
    specs: [
      "Power Output: 100W USB-C PD 3.1",
      "Video: HDMI 2.0 (4K @ 60Hz)",
      "Data Ports: 2x USB-A 10Gbps, SD 4.0 UHS-II",
      "Dimensions: 76 x 54 x 28 mm (185g)",
    ],
  },
  {
    id: "lumen-keylight",
    name: "Lumen Keylight",
    tagline: "Anodized aluminum EDC flashlight with 95+ CRI beam.",
    price: 64,
    category: "Gadgets",
    emoji: "🔦",
    accent: "#4f46e5",
    image: "/products/lumen-keylight.svg",
    description:
      "CNC-machined from 6061 aerospace aluminum with a high-CRI Nichia emitter that renders true colors on night trails, camp setups, or late-night hardware repairs.",
    specs: [
      "Max Output: 1,200 lumens (4,500K neutral)",
      "Charging: Hidden waterproof USB-C port",
      "Ingress Rating: IP68 submersible (2m)",
      "Tailcap: Magnetic base + titanium clip",
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
