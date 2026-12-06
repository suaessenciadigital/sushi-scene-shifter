import salmao from "@/assets/combo-salmao.jpg";
import atum from "@/assets/combo-atum.jpg";
import veg from "@/assets/combo-veg.jpg";
import gold from "@/assets/combo-gold.jpg";
import nigiri from "@/assets/f-nigiri.jpg";
import maki from "@/assets/f-maki.jpg";
import hashi from "@/assets/f-hashi.jpg";
import gengibre from "@/assets/f-gengibre.jpg";
import shoyu from "@/assets/f-shoyu.jpg";
import hotroll from "@/assets/f-hotroll.jpg";

export type Product = { id: string; name: string; desc: string; price: number; image: string; category: string };

export type Combo = Product & {
  kanji: string;
  tagline: string;
  pieces: number;
  theme: { bg1: string; bg2: string; glow: string; text: string; accent: string };
  floaters: string[];
};

export const DELIVERY_FEE = 8.9;

export const combos: Combo[] = [
  {
    id: "combo-salmao", category: "Combos", name: "Combo Salmão", kanji: "鮭", pieces: 24,
    tagline: "O clássico em tons de coral", desc: "Nigiris, uramakis e sashimi de salmão fresco.",
    price: 89.9, image: salmao,
    theme: { bg1: "oklch(0.28 0.09 40)", bg2: "oklch(0.12 0.03 30)", glow: "oklch(0.72 0.17 45)", text: "oklch(0.96 0.03 60)", accent: "oklch(0.75 0.16 50)" },
    floaters: [nigiri, maki, gengibre, hashi, shoyu, hotroll],
  },
  {
    id: "combo-atum", category: "Combos", name: "Atum Imperial", kanji: "鮪", pieces: 20,
    tagline: "Intenso, profundo, rubi", desc: "Atum bluefin em nigiri, sashimi e spicy rolls com tobiko.",
    price: 109.9, image: atum,
    theme: { bg1: "oklch(0.25 0.1 15)", bg2: "oklch(0.1 0.03 10)", glow: "oklch(0.6 0.2 20)", text: "oklch(0.95 0.02 20)", accent: "oklch(0.68 0.2 22)" },
    floaters: [shoyu, maki, hashi, hotroll, nigiri, gengibre],
  },
  {
    id: "combo-veg", category: "Combos", name: "Jardim Zen", kanji: "緑", pieces: 22,
    tagline: "Leve, fresco, vegetal", desc: "Abacate, pepino, aspargos e edamame em peças delicadas.",
    price: 74.9, image: veg,
    theme: { bg1: "oklch(0.27 0.07 150)", bg2: "oklch(0.11 0.03 160)", glow: "oklch(0.72 0.17 140)", text: "oklch(0.96 0.03 130)", accent: "oklch(0.8 0.17 135)" },
    floaters: [hotroll, maki, gengibre, hashi, hotroll, shoyu],
  },
  {
    id: "combo-gold", category: "Combos", name: "Premium Dourado", kanji: "金", pieces: 18,
    tagline: "Wagyu, uni e folha de ouro", desc: "Seleção do chef com wagyu, ouriço, caviar e ouro comestível.",
    price: 189.9, image: gold,
    theme: { bg1: "oklch(0.22 0.04 80)", bg2: "oklch(0.08 0.01 80)", glow: "oklch(0.8 0.14 85)", text: "oklch(0.95 0.05 90)", accent: "oklch(0.82 0.15 85)" },
    floaters: [hashi, nigiri, shoyu, maki, gengibre, nigiri],
  },
];

export const categories = ["Combos", "Sashimi", "Nigiri", "Uramaki", "Temaki", "Hot Rolls", "Bebidas", "Sobremesas"];

export const products: Product[] = [...combos];

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const store = {
  address: "Rua dos Pinheiros, 1240 — Pinheiros, São Paulo — SP, 05422-001",
  phone: "(11) 3456-7890",
  phoneHref: "tel:+551134567890",
  hours: [
    ["Segunda", "Fechado"], ["Terça", "18h – 23h30"], ["Quarta", "18h – 23h30"], ["Quinta", "18h – 23h30"],
    ["Sexta", "18h – 00h"], ["Sábado", "12h – 15h · 18h – 00h"], ["Domingo", "12h – 15h · 18h – 23h"],
  ] as const,
};
