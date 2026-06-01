import type { LucideIcon } from "lucide-react";
import {
  Eye,
  Flower2,
  Gem,
  Palette,
  PenLine,
  Sparkles,
  Waves,
} from "lucide-react";

export const SALON_NAME = "Shamsa Beauty Salon";
export const PHONE_DISPLAY = "0320-4139429";
export const PHONE_E164 = "+923204139429";
export const WHATSAPP_URL =
  "https://wa.me/923204139429?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.";
export const TEL_URL = `tel:${PHONE_E164}`;
export const ADDRESS =
  "House no. 7-c, Street No.5 Railway Officers Colony, Walton Lahore Cantt.";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=House+no.+7-c,+Street+No.5+Railway+Officers+Colony,+Walton+Lahore+Cantt&output=embed";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceItem = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export const SERVICES: ServiceItem[] = [
  {
    name: "Eyebrow Threading",
    description: "Precise shaping for a polished, natural look.",
    icon: Sparkles,
  },
  {
    name: "Hair Treatment",
    description: "Nourishing treatments for healthy, glossy hair.",
    icon: Waves,
  },
  {
    name: "Facial & Skin Care",
    description: "Rejuvenating facials tailored to your skin type.",
    icon: Flower2,
  },
  {
    name: "Makeup & Hairstyling",
    description: "Flawless looks for parties, events, and everyday glam.",
    icon: Palette,
  },
  {
    name: "EYE LASH Extension",
    description: "Fuller, longer lashes with a luxurious finish.",
    icon: Eye,
  },
  {
    name: "Injection Mehndi",
    description: "Intricate, long-lasting mehndi with fine detail.",
    icon: PenLine,
  },
  {
    name: "Bridal Makeup",
    description: "Stunning bridal packages for your special day.",
    icon: Gem,
  },
];
