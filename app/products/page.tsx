import { PageShell } from "../components/page-shell";
import { getProducts } from "../lib/master-data";
import { ProductsTable } from "./products-table";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <PageShell title="Products" description="Maintain catalog items and pricing details.">
      <ProductsTable products={products.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category ?? "",
        sku: product.sku ?? "",
        price: Number(product.price),
        status: product.status,
      }))} />
    </PageShell>
  );
}
