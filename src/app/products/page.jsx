import ProductCard from "@/components/UI/ProductCard";

const getProducts = async () => {
  const res = await fetch("http://localhost:4000/products");
  if (!res.ok) throw new Error("data not fetching");

  return res.json();
};

const ProductsPage = async () => {
  const productData = await getProducts();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4 mt-8">
      {productData.map((item) => (
        <ProductCard key={item.id} />
      ))}
    </div>
  );
};
export default ProductsPage;
