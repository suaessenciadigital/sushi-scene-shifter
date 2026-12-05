import salmao from "@/assets/combo-salmao.jpg";
import atum from "@/assets/combo-atum.jpg";
import veg from "@/assets/combo-veg.jpg";
import gold from "@/assets/combo-gold.jpg";
import nigiri from "@/assets/f-nigiri.jpg";
import maki from "@/assets/f-maki.jpg";
import hashi from "@/assets/f-hashi.jpg";
import wasabi from "@/assets/f-wasabi.jpg";
import gengibre from "@/assets/f-gengibre.jpg";
import shoyu from "@/assets/f-shoyu.jpg";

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
    floaters: [nigiri, maki, gengibre, hashi, shoyu, wasabi],
  },
  {
    id: "combo-atum", category: "Combos", name: "Atum Imperial", kanji: "鮪", pieces: 20,
    tagline: "Intenso, profundo, rubi", desc: "Atum bluefin em nigiri, sashimi e spicy rolls com tobiko.",
    price: 109.9, image: atum,
    theme: { bg1: "oklch(0.25 0.1 15)", bg2: "oklch(0.1 0.03 10)", glow: "oklch(0.6 0.2 20)", text: "oklch(0.95 0.02 20)", accent: "oklch(0.68 0.2 22)" },
    floaters: [shoyu, maki, hashi, wasabi, nigiri, gengibre],
  },
  {
    id: "combo-veg", category: "Combos", name: "Jardim Zen", kanji: "緑", pieces: 22,
    tagline: "Leve, fresco, vegetal", desc: "Abacate, pepino, aspargos e edamame em peças delicadas.",
    price: 74.9, image: veg,
    theme: { bg1: "oklch(0.27 0.07 150)", bg2: "oklch(0.11 0.03 160)", glow: "oklch(0.72 0.17 140)", text: "oklch(0.96 0.03 130)", accent: "oklch(0.8 0.17 135)" },
    floaters: [wasabi, maki, gengibre, hashi, wasabi, shoyu],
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

export const products: Product[] = [
  ...combos,
  { id: "sash-salmao", category: "Sashimi", name: "Sashimi de Salmão", desc: "10 fatias de salmão fresco.", price: 42.9, image: salmao },
  { id: "sash-atum", category: "Sashimi", name: "Sashimi de Atum", desc: "10 fatias de atum vermelho.", price: 52.9, image: atum },
  { id: "nig-salmao", category: "Nigiri", name: "Nigiri Salmão", desc: "4 unidades com arroz temperado.", price: 22.9, image: nigiri },
  { id: "nig-skin", category: "Nigiri", name: "Nigiri Maçaricado", desc: "4 unidades de salmão flambado.", price: 25.9, image: nigiri },
  { id: "ura-phila", category: "Uramaki", name: "Uramaki Philadelphia", desc: "8 peças, salmão e cream cheese.", price: 29.9, image: maki },
  { id: "ura-avoc", category: "Uramaki", name: "Uramaki Avocado", desc: "8 peças com abacate e pepino.", price: 26.9, image: maki },
  { id: "tem-salmao", category: "Temaki", name: "Temaki Salmão", desc: "Cone de nori com salmão e cebolinha.", price: 28.9, image: maki },
  { id: "tem-spicy", category: "Temaki", name: "Temaki Spicy Atum", desc: "Atum picante e tobiko.", price: 31.9, image: maki },
  { id: "hot-phila", category: "Hot Rolls", name: "Hot Philadelphia", desc: "10 peças empanadas com tarê.", price: 34.9, image: maki },
  { id: "hot-banana", category: "Hot Rolls", name: "Hot Banana", desc: "Sobremesa empanada com canela.", price: 24.9, image: gengibre },
  { id: "beb-cha", category: "Bebidas", name: "Chá Verde Gelado", desc: "500 ml, levemente adoçado.", price: 9.9, image: wasabi },
  { id: "beb-sake", category: "Bebidas", name: "Saquê Junmai", desc: "300 ml, servido gelado.", price: 39.9, image: shoyu },
  { id: "sob-mochi", category: "Sobremesas", name: "Mochi de Matcha", desc: "3 unidades artesanais.", price: 18.9, image: wasabi },
  { id: "sob-tempura", category: "Sobremesas", name: "Sorvete Tempura", desc: "Sorvete de baunilha empanado.", price: 21.9, image: gengibre },
];

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
