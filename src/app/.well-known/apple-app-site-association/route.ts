/**
 * iOS Universal Links: a product link (<site>/<product-slug>) opens the brand's app (TazaHat / Machranga) when it is installed. Every one-word address is a
 * product, so the pages of the site itself are left out here (they stay in the browser).
 */
import { appIds } from "@/lib/server/appIds";

export const dynamic = "force-static";

const SITE_PAGES = ["aboutUs", "allCategory", "checkout", "contactUs", "delivery-service", "deliveryService", "myprofile", "orders", "priceList", "privacyPolicy", "productDetails", "products", "profile", "wishlist", "cart", "compare", "api", "uploads", "crm", "_next", "images"];

export function GET() {
  return new Response(
    JSON.stringify({
      applinks: {
        details: [
          {
            appIDs: [appIds.ios],
            components: [
              { "/": "/", exclude: true },
              ...SITE_PAGES.flatMap((p) => [{ "/": `/${p}`, exclude: true }, { "/": `/${p}/*`, exclude: true }]),
              { "/": "/*" },
            ],
          },
        ],
      },
    }),
    { headers: { "content-type": "application/json" } },
  );
}
