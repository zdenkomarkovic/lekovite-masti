import { buildMetadata } from "@/lib/metadata";
import { CartView } from "@/components/cart/CartView";
import { SITE_URL } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Korpa",
  url: `${SITE_URL}/korpa`,
  noIndex: true,
});

export default function CartPage() {
  return (
    <main className="container-x min-h-[60vh] py-12">
      <h1 className="text-center text-4xl font-bold sm:text-5xl">Korpa</h1>
      <CartView />
    </main>
  );
}
