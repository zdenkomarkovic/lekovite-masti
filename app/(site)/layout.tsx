import "../globals.css";
import { Header } from "@/components/layout/Header";
import { CartProvider } from "@/components/cart/CartContext";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/lib/get-products";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  // klijentu šaljemo samo ono što korpi i meniju treba
  const products = (await getProducts()).map(({ slug, name, size, price, image }) => ({
    slug,
    name,
    size,
    price,
    image,
  }));

  return (
    <CartProvider products={products}>
      <Header />
      {children}
      <Footer />
    </CartProvider>
  );
}
