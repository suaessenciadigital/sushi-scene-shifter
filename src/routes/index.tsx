import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/sushi/Header";
import { Hero } from "@/components/sushi/Hero";
import { Menu } from "@/components/sushi/Menu";
import { Sections } from "@/components/sushi/Sections";
import { CartDrawer } from "@/components/sushi/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kaizen Sushi — Delivery de sushi" },
      { name: "description", content: "Combos de sushi preparados na hora e entregues em até 45 minutos." },
      { property: "og:title", content: "Kaizen Sushi — Delivery de sushi" },
      { property: "og:description", content: "Combos de sushi preparados na hora e entregues em até 45 minutos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Sections />
      </main>
      <CartDrawer />
    </CartProvider>
  );
}
