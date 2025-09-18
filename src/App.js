import FilterableProductTable from "./components/FilterableProductTable";
import PRODUCTS from "./data/products.json";
export default function App() {
  return <FilterableProductTable products={PRODUCTS} />;
}